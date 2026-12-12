\# API Documentation



Base URL (local): `http://localhost:8080`



All error responses use this JSON shape:



```json

{ "success": false, "message": "Description of the problem" }

```



\---



\## GET /api/health



Checks that the backend is running.



\*\*Response 200\*\*



```json

{ "status": "UP" }

```



\---



\## GET /api/voices



Returns every supported language and its voices. The backend is the source of truth: the frontend builds its dropdowns from this list.



\*\*Response 200\*\*



```json

\[

&#x20; {

&#x20;   "code": "en-US",

&#x20;   "label": "English",

&#x20;   "voices": \["Sophia (Warm \& Gentle)", "Daniel (Calm \& Clear)"]

&#x20; },

&#x20; {

&#x20;   "code": "hi-IN",

&#x20;   "label": "Hindi",

&#x20;   "voices": \["Ananya (Soft \& Friendly)", "Rohan (Deep \& Steady)"]

&#x20; }

]

```



Supported language codes: `en-US`, `hi-IN`, `gu-IN`, `mr-IN`, `es-ES`, `fr-FR`, `de-DE`.



The first voice of each language is a female-sounding variant and the second is a male-sounding variant.



\---



\## POST /api/tts



Converts text to speech.



\*\*Headers\*\*



| Header | Value |

|---|---|

| Content-Type | `application/json` (required) |



\*\*Request body\*\*



```json

{

&#x20; "text": "Hello, welcome to our application.",

&#x20; "language": "en-US",

&#x20; "voice": "Sophia (Warm \& Gentle)"

}

```



| Field | Rules |

|---|---|

| `text` | Required, not blank, at most 500 characters |

| `language` | Required, must be one of the supported codes |

| `voice` | Required, must belong to the chosen language |



\*\*Response 200\*\*



\- `Content-Type: audio/wav`

\- `Cache-Control: no-store`

\- The body is the raw audio file (not JSON)



\*\*Example with curl\*\*



```

curl -X POST http://localhost:8080/api/tts ^

&#x20; -H "Content-Type: application/json" ^

&#x20; -d "{\\"text\\":\\"Hello\\",\\"language\\":\\"en-US\\",\\"voice\\":\\"Sophia (Warm \& Gentle)\\"}" ^

&#x20; --output speech.wav

```



\---



\## Error responses



| Status | Cause | Example message |

|---|---|---|

| 400 | Empty or blank text | Text must not be empty |

| 400 | Text longer than 500 characters | Text must be at most 500 characters |

| 400 | Missing language or voice | Language is required / Voice is required |

| 400 | Unsupported language | Unsupported language: xx-XX |

| 400 | Voice not in the chosen language | The selected voice does not belong to the selected language |

| 400 | Missing or invalid JSON body | Request body is missing or is not valid JSON |

| 404 | Unknown URL | Resource not found |

| 405 | Wrong HTTP method (for example GET on /api/tts) | HTTP method not allowed for this endpoint |

| 415 | Content-Type is not JSON | Content-Type must be application/json |

| 429 | More than 10 requests per minute from one IP address | Too many requests. Please wait a moment and try again. |

| 500 | Unexpected server error | Something went wrong on the server |

| 503 | The speech engine is missing, failed or timed out | The speech service is temporarily unavailable. Please try again later. |



The 429 response includes a `Retry-After` header with the number of seconds to wait.



\---



\## Limits and rules



\- Rate limit: 10 requests per minute per IP address, on `POST /api/tts` only

\- CORS: only `http://localhost:5173` may call the API from a browser

\- Generated audio is never stored: it is written to a temporary file that is deleted right after the response is built

\- Internal details such as stack traces are never returned

