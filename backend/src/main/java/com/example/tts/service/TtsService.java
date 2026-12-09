package com.example.tts.service;

import org.springframework.stereotype.Service;

import com.example.tts.dto.TtsRequest;
import com.example.tts.exception.InvalidRequestException;
import com.example.tts.model.AudioResult;

@Service
public class TtsService {

    private final VoiceCatalog voiceCatalog;
    private final TtsClient ttsClient;

    public TtsService(VoiceCatalog voiceCatalog, TtsClient ttsClient) {
        this.voiceCatalog = voiceCatalog;
        this.ttsClient = ttsClient;
    }

    public AudioResult synthesize(TtsRequest request) {
        if (voiceCatalog.findLanguage(request.language()).isEmpty()) {
            throw new InvalidRequestException("Unsupported language: " + request.language());
        }
        if (!voiceCatalog.isValid(request.language(), request.voice())) {
            throw new InvalidRequestException("The selected voice does not belong to the selected language");
        }
        return ttsClient.synthesize(request.text(), request.language(), request.voice());
    }
}