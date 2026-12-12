package com.example.tts.config;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class RateLimitInterceptor implements HandlerInterceptor {

    private static final int MAX_REQUESTS = 10;
    private static final long WINDOW_MS = 60_000;
    private static final int MAX_TRACKED_CLIENTS = 10_000;

    private static class Window {
        long start;
        int count;
    }

    private final Map<String, Window> windows = new ConcurrentHashMap<>();

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws IOException {

        // browsers send an OPTIONS "preflight" first; it must not count
        if ("OPTIONS".equals(request.getMethod())) {
            return true;
        }

        long now = System.currentTimeMillis();

        // keep memory bounded: drop expired entries when the map grows large
        if (windows.size() > MAX_TRACKED_CLIENTS) {
            windows.values().removeIf(w -> now - w.start > WINDOW_MS);
        }

        Window window = windows.computeIfAbsent(request.getRemoteAddr(), k -> new Window());
        boolean allowed;
        long retryAfterSeconds = 0;

        synchronized (window) {
            if (now - window.start > WINDOW_MS) {
                window.start = now;
                window.count = 0;
            }
            window.count++;
            allowed = window.count <= MAX_REQUESTS;
            if (!allowed) {
                retryAfterSeconds = Math.max(1, (WINDOW_MS - (now - window.start)) / 1000);
            }
        }

        if (!allowed) {
            response.setStatus(429);
            response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
            response.setContentType("application/json");
            response.setCharacterEncoding(StandardCharsets.UTF_8.name());
            response.getWriter().write(
                "{\"success\":false,\"message\":\"Too many requests. Please wait a moment and try again.\"}");
            return false;
        }
        return true;
    }
}