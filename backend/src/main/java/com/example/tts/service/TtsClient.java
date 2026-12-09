package com.example.tts.service;

import com.example.tts.model.AudioResult;

public interface TtsClient {

    AudioResult synthesize(String text, String language, String voice);
}