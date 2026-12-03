\# Text-to-Speech Application



\## What this app does

This is a web app that turns written text into spoken audio. The user types or pastes text, chooses a language and a voice, and clicks "Generate Speech". The app then plays the audio in the browser, and the user can also download it.



\## How it works

1\. The user enters text and picks a language and voice in the React frontend.

2\. React sends this information to the Spring Boot backend as an HTTP request.

3\. The backend checks that the input is valid, then asks the Text-to-Speech provider to create the audio.

4\. The provider sends the audio back to the backend.

5\. The backend sends the audio to React, which plays it in an audio player and offers a download button.



\## Why the backend is needed

React code runs in the user's browser, so anyone can read it. If the TTS API key were in React, someone could steal it and misuse it. The backend keeps the key secret, validates the input, and can limit abuse.



\## Tech stack

\- Frontend: React.js, Tailwind CSS

\- Backend: Java, Spring Boot (Spring Web, Validation)

\- TTS provider: to be decided



\## Planned API endpoints

\- POST /api/tts - receives the text, language and voice as JSON, and returns the generated audio (MP3).

\- GET /api/voices - returns the list of supported languages and the voices available for each.

\- GET /api/health - returns a simple status to show that the backend is running.



\## Version 1 features (Level 1)

\- Text input with character count (max 500)

\- Language and voice selection

\- Generate speech

\- Audio playback

\- Download audio

\- Error messages



\## Later (optional)

\- User accounts, speech history, file upload, AI text enhancement

