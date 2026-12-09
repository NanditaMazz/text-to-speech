package com.example.tts.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TtsRequest(
    @NotBlank(message = "Text must not be empty")
    @Size(max = 500, message = "Text must be at most 500 characters")
    String text,

    @NotBlank(message = "Language is required")
    String language,

    @NotBlank(message = "Voice is required")
    String voice
) {}