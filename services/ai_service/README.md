# AI Mentor AI service

Python service that generates quiz questions, topic outlines, text lessons and lesson
checks. It is the only component allowed to call an LLM.

## Layout

| Path | Responsibility |
|------|----------------|
| `app/main.py` | FastAPI application and health endpoint |
| `app/api/routes.py` | `POST /generate/{task}` endpoint |
| `app/schemas.py` | Request/response schemas with camelCase aliases for the Node API |
| `app/providers/` | One interface, three implementations: Gemini (primary), Groq (backup), Mock (tests) |
| `app/prompts/registry.py` | Versioned prompts built only from skill keys, levels and topics (AI-17) |
| `app/generation/validator.py` | Schema/shape checks for every task (AI-01 to AI-06) |
| `app/generation/safety.py` | Dangerous-command and approved-link checks (AI-14 to AI-16) |
| `app/generation/orchestrator.py` | 3 retries, backup provider, 60 s budget, friendly failure (AI-07 to AI-09) |
| `app/resources/` | Editable safety configuration — no code change to update |

## Run locally

```powershell
cd services/ai_service
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:AI_PROVIDER_MODE = "mock"
uvicorn app.main:app --reload --port 8000
```

Set `AI_PROVIDER_MODE=gemini` with `GEMINI_API_KEY`, or `groq` with `GROQ_API_KEY`, to
use real providers. CI always uses `mock` so tests never consume quota (AI-22).

## Test

```powershell
pytest
```
