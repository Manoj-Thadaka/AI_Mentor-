from ..config import settings
from .base import Provider
from .gemini import GeminiProvider
from .groq import GroqProvider
from .mock import MockProvider

_builders = {
    "mock": MockProvider,
    "gemini": GeminiProvider,
    "groq": GroqProvider,
}


def get_primary() -> Provider:
    mode = settings.provider_mode.lower()
    if mode not in _builders:
        raise ValueError(f"Unknown AI_PROVIDER_MODE: {mode}")
    return _builders[mode]()


def get_backup() -> Provider:
    """Groq is the backup when Gemini was primary; otherwise mock stays self-contained."""
    if settings.provider_mode.lower() == "gemini":
        return GroqProvider()
    return MockProvider()
