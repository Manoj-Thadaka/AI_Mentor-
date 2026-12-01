import httpx

from ..config import settings
from .base import Provider, ProviderError


class GeminiProvider(Provider):
    """Primary provider. Uses a plain HTTP call behind the shared provider interface."""

    name = "gemini"
    endpoint = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

    def generate(self, prompt: str, task: str) -> dict:
        if not settings.gemini_api_key:
            raise ProviderError("GEMINI_API_KEY is not configured", retryable=False)
        url = self.endpoint.format(model=settings.gemini_model)
        try:
            response = httpx.post(
                url,
                params={"key": settings.gemini_api_key},
                json={"contents": [{"parts": [{"text": prompt}]}]},
                timeout=settings.timeout_seconds,
            )
            response.raise_for_status()
            text = response.json()["candidates"][0]["content"]["parts"][0]["text"]
        except (httpx.HTTPError, KeyError, IndexError) as exc:
            raise ProviderError(f"Gemini request failed: {exc}") from exc
        import json

        try:
            return json.loads(text)
        except json.JSONDecodeError as exc:
            raise ProviderError("Gemini returned invalid JSON") from exc
