package com.example.tts.service;

import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.example.tts.exception.InvalidRequestException;
import com.example.tts.exception.TtsUnavailableException;
import com.example.tts.model.AudioResult;

@Component
public class LocalTtsClient implements TtsClient {

    // our language codes -> eSpeak NG language codes
    private static final Map<String, String> ESPEAK_LANGUAGES = Map.of(
        "en-US", "en-us",
        "hi-IN", "hi",
        "gu-IN", "gu",
        "mr-IN", "mr",
        "es-ES", "es",
        "fr-FR", "fr",
        "de-DE", "de"
    );

    // 1st voice in a language = female variant, 2nd = male variant
    private static final String[] VARIANTS = { "+f3", "+m3" };

    private static final long TIMEOUT_SECONDS = 15;

    private final VoiceCatalog voiceCatalog;
    private final String espeakPath;

    public LocalTtsClient(VoiceCatalog voiceCatalog,
                          @Value("${tts.espeak-path:espeak-ng}") String espeakPath) {
        this.voiceCatalog = voiceCatalog;
        this.espeakPath = espeakPath;
    }

    @Override
    public AudioResult synthesize(String text, String language, String voice) {
        String espeakLanguage = ESPEAK_LANGUAGES.get(language);
        if (espeakLanguage == null) {
            throw new InvalidRequestException("Unsupported language: " + language);
        }

        int voiceIndex = voiceCatalog.findLanguage(language)
                .map(l -> l.voices().indexOf(voice))
                .orElse(-1);
        if (voiceIndex < 0) {
            throw new InvalidRequestException("Unsupported voice: " + voice);
        }
        String variant = VARIANTS[Math.min(voiceIndex, VARIANTS.length - 1)];

        Path outputFile = null;
        try {
            outputFile = Files.createTempFile("tts-", ".wav");

            ProcessBuilder builder = new ProcessBuilder(
                    espeakPath, "-v", espeakLanguage + variant, "--stdin", "-w", outputFile.toString());
            builder.redirectErrorStream(true);
            builder.redirectOutput(ProcessBuilder.Redirect.DISCARD);

            Process process = builder.start();
            try (OutputStream stdin = process.getOutputStream()) {
                stdin.write(text.getBytes(StandardCharsets.UTF_8));
            }

            if (!process.waitFor(TIMEOUT_SECONDS, TimeUnit.SECONDS)) {
                process.destroyForcibly();
                throw new TtsUnavailableException("The speech engine took too long to respond");
            }
            if (process.exitValue() != 0) {
                throw new TtsUnavailableException("The speech engine failed to generate audio");
            }

            byte[] audio = Files.readAllBytes(outputFile);
            if (audio.length == 0) {
                throw new TtsUnavailableException("The speech engine produced no audio");
            }
            return new AudioResult(audio, "audio/wav");

        } catch (IOException e) {
            throw new TtsUnavailableException("The speech engine is not available", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new TtsUnavailableException("The speech request was interrupted", e);
        } finally {
            if (outputFile != null) {
                try {
                    Files.deleteIfExists(outputFile);
                } catch (IOException ignored) {
                    // a leftover temp file is not worth failing the request
                }
            }
        }
    }
}