package com.example.tts.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tts.model.Language;
import com.example.tts.service.VoiceCatalog;

@RestController
@RequestMapping("/api")
public class VoicesController {

    private final VoiceCatalog voiceCatalog;

    public VoicesController(VoiceCatalog voiceCatalog) {
        this.voiceCatalog = voiceCatalog;
    }

    @GetMapping("/voices")
    public List<Language> voices() {
        return voiceCatalog.getLanguages();
    }
}