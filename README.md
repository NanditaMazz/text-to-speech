\# Text-to-Speech Application



A web application that converts written text into spoken audio. The user types or pastes text, chooses a language and a voice, and generates speech that can be played in the browser and downloaded as a WAV file.



Built with \*\*React\*\* (frontend) and \*\*Java Spring Boot\*\* (backend). Speech is generated offline by \*\*eSpeak NG\*\*.



Author: Nandita Majumdar
Demo video: https://drive.google.com/file/d/14xZDyIVKIHb61W3yWXOGQal5l_d7DUAs/view?usp=drive_link

Presentation: docs/presentation.pptx

\## Features



\- Text input with character count (max 500) and word count

\- 7 languages: English, Hindi, Gujarati, Marathi, Spanish, French, German

\- 2 voices per language, loaded from the backend

\- Generate speech, play, pause, seek and adjust volume

\- Download the generated audio (WAV)

\- Clear error messages: empty text, text too long, server unreachable, too many requests, speech engine unavailable



\## Screenshots



!\[Main page](docs/screenshot-main.png)



The original design sketch is in `docs/ui-blueprint.png`.



\## How it works



```

Browser (React)  ->  Spring Boot  ->  eSpeak NG (local program)

&#x20;      ^                                      |

&#x20;      +------------- audio (WAV) ------------+

```



1\. The user enters text and picks a language and voice in the React page.

2\. React sends `{text, language, voice}` to `POST /api/tts`.

3\. Spring Boot validates the request, checks that the voice belongs to the language, and runs eSpeak NG.

4\. The backend returns the audio bytes. React turns them into a playable and downloadable file.



The backend is needed because the browser must never run the speech engine or hold secrets directly. It also validates input, limits abuse and hides internal errors.



\## Tech stack



| Part | Technology |

|---|---|

| Frontend | React (Vite), Tailwind CSS |

| Backend | Java 17, Spring Boot 4, Spring Web, Spring Validation |

| Speech engine | eSpeak NG (offline) |

| Testing | Postman |



\## Project structure



```

text-to-speech/

&#x20; frontend/               React app

&#x20;   src/components/       TextInput, LanguageSelector, VoiceSelector,

&#x20;                         GenerateButton, ErrorMessage, AudioPlayer, DownloadButton

&#x20;   src/data/voices.js    fallback voice list

&#x20; backend/                Spring Boot app

&#x20;   src/main/java/com/example/tts/

&#x20;     controller/         HealthController, VoicesController, TtsController

&#x20;     service/            TtsService, VoiceCatalog, TtsClient, LocalTtsClient

&#x20;     dto/                TtsRequest, ApiError

&#x20;     model/              Language, AudioResult

&#x20;     exception/          GlobalExceptionHandler and custom exceptions

&#x20;     config/             CorsConfig, RateLimitInterceptor

&#x20; docs/                   design sketch, API documentation, Postman collection

```



\## Requirements



\- Java 17

\- Node.js 18 or newer

\- eSpeak NG (https://github.com/espeak-ng/espeak-ng/releases)

\- Git



On Windows, install eSpeak NG with its installer, then open a \*\*new\*\* terminal and check:



```

espeak-ng --version

```



\## Run locally



Use two terminals.



\*\*Backend\*\* (port 8080):



```

cd backend

.\\mvnw spring-boot:run

```



\*\*Frontend\*\* (port 5173):



```

cd frontend

npm install

npm run dev

```



Open http://localhost:5173. The line under the title should say "Backend: connected".



If `espeak-ng` is not on your PATH, set its location in `backend/src/main/resources/application.properties`:



```

tts.espeak-path=C:/Program Files/eSpeak NG/espeak-ng.exe

```



\## API



Full details are in \[docs/API.md](docs/API.md).



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/health` | Returns `{"status":"UP"}` |

| GET | `/api/voices` | Lists languages and their voices |

| POST | `/api/tts` | Takes `{text, language, voice}` and returns WAV audio |



\## Validation and security



\- Text must not be empty or only spaces, and must be at most 500 characters

\- Language must be supported, and the voice must belong to that language

\- Requests must be JSON (`Content-Type: application/json`)

\- Rate limit: 10 requests per minute per IP address on `/api/tts` (HTTP 429)

\- CORS allows only the frontend origin (`http://localhost:5173`)

\- The speech engine is started without a shell, and the voice setting comes from a fixed mapping, so user text cannot become a command

\- Generated audio is written to a temporary file that is deleted immediately

\- Errors return a clean JSON message, with no stack traces or internal details



\## Error responses



All errors use the same shape:



```json

{ "success": false, "message": "Text must not be empty" }

```



| Status | When |

|---|---|

| 400 | Empty text, text too long, unsupported language, voice not in language, invalid JSON |

| 405 | Wrong HTTP method |

| 415 | Content-Type is not JSON |

| 429 | Too many requests |

| 500 | Unexpected server error |

| 503 | The speech engine is missing, failed or timed out |



\## Testing



\- `docs/text-to-speech.postman\_collection.json` contains the success case and the error cases (empty text, too long, invalid language, wrong voice, broken JSON, wrong content type, wrong method, rate limit).

\- Browser checks: empty text, backend switched off, language change updating the voices, audio playback and download.



\## Known limitations



\- Voice quality is basic and robotic, because eSpeak NG builds speech from rules instead of recordings. The words are correct, but the voice is not natural.

\- The two voices per language are a female-sounding and a male-sounding variant of the same engine voice.

\- The rate limiter keeps its counters in memory, so they reset when the backend restarts.

\- Not deployed: the backend needs eSpeak NG installed on its host.



\## Possible next steps



\- Add a clearer neural engine (for example Piper) as another `TtsClient` implementation. The `TtsClient` interface means the rest of the app would not change.

\- Speaking speed and pitch controls

\- Speech history and user accounts

\- Deployment (frontend on a static host, backend in a Docker container that installs eSpeak NG)



\## Design note



The backend talks to the speech engine only through the `TtsClient` interface. During development a fake client returned a test tone, so the whole pipeline could be tested before the real engine was added. Replacing it with `LocalTtsClient` required no change to the controllers, validation or React code.



\## Licenses



This project calls eSpeak NG as a separate program. eSpeak NG is released under the GPL; see its project page for details.

