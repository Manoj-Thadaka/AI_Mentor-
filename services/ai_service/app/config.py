import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    provider_mode: str = os.getenv("AI_PROVIDER_MODE", "mock")
    gemini_api_key: str = os.getenv("GEMINI_API_KEY", "")
    groq_api_key: str = os.getenv("GROQ_API_KEY", "")
    gemini_model: str = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
    groq_model: str = os.getenv("GROQ_MODEL", "llama-3.1-8b-instant")
    prompt_version: str = os.getenv("PROMPT_VERSION", "v1")
    max_retries: int = int(os.getenv("AI_MAX_RETRIES", "3"))
    timeout_seconds: int = int(os.getenv("AI_REQUEST_TIMEOUT_SECONDS", "60"))


settings = Settings()
