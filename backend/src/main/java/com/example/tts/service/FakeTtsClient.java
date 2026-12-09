package com.example.tts.service;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;

import org.springframework.stereotype.Component;

import com.example.tts.model.AudioResult;

@Component
public class FakeTtsClient implements TtsClient {

    private static final int SAMPLE_RATE = 16000;

    @Override
    public AudioResult synthesize(String text, String language, String voice) {
        // Longer text gives a longer beep (between 1 and 5 seconds)
        double seconds = Math.min(5.0, Math.max(1.0, text.length() / 20.0));
        int samples = (int) (SAMPLE_RATE * seconds);

        byte[] pcm = new byte[samples * 2];
        for (int i = 0; i < samples; i++) {
            double fade = Math.min(1.0, Math.min(i, samples - i) / 800.0);
            short value = (short) (Math.sin(2 * Math.PI * 440.0 * i / SAMPLE_RATE) * 8000 * fade);
            pcm[2 * i] = (byte) (value & 0xff);
            pcm[2 * i + 1] = (byte) ((value >> 8) & 0xff);
        }
        return new AudioResult(toWav(pcm), "audio/wav");
    }

    private byte[] toWav(byte[] pcm) {
        ByteBuffer buf = ByteBuffer.allocate(44 + pcm.length).order(ByteOrder.LITTLE_ENDIAN);
        buf.put("RIFF".getBytes(StandardCharsets.US_ASCII));
        buf.putInt(36 + pcm.length);
        buf.put("WAVE".getBytes(StandardCharsets.US_ASCII));
        buf.put("fmt ".getBytes(StandardCharsets.US_ASCII));
        buf.putInt(16);
        buf.putShort((short) 1);              // PCM
        buf.putShort((short) 1);              // mono
        buf.putInt(SAMPLE_RATE);
        buf.putInt(SAMPLE_RATE * 2);          // bytes per second
        buf.putShort((short) 2);              // bytes per sample
        buf.putShort((short) 16);             // bits per sample
        buf.put("data".getBytes(StandardCharsets.US_ASCII));
        buf.putInt(pcm.length);
        buf.put(pcm);
        return buf.array();
    }
}