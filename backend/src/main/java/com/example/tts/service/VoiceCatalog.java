package com.example.tts.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.tts.model.Language;

@Component
public class VoiceCatalog {

    private final List<Language> languages = List.of(
        new Language("en-US", "English", List.of("Sophia (Warm & Gentle)", "Daniel (Calm & Clear)")),
        new Language("hi-IN", "Hindi", List.of("Ananya (Soft & Friendly)", "Rohan (Deep & Steady)")),
        new Language("gu-IN", "Gujarati", List.of("Isha (Gentle & Clear)", "Kiran (Calm & Steady)")),
        new Language("mr-IN", "Marathi", List.of("Sneha (Warm & Soft)", "Aditya (Clear & Firm)")),
        new Language("es-ES", "Spanish", List.of("Lucia (Bright & Lively)", "Mateo (Warm & Smooth)")),
        new Language("fr-FR", "French", List.of("Camille (Light & Elegant)", "Louis (Calm & Deep)")),
        new Language("de-DE", "German", List.of("Hannah (Clear & Friendly)", "Lukas (Steady & Warm)"))
    );

    public List<Language> getLanguages() {
        return languages;
    }

    public Optional<Language> findLanguage(String code) {
        return languages.stream().filter(l -> l.code().equals(code)).findFirst();
    }

    public boolean isValid(String languageCode, String voice) {
        return findLanguage(languageCode)
            .map(l -> l.voices().contains(voice))
            .orElse(false);
    }
}