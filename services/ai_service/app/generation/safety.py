import json
import re
from pathlib import Path

_RESOURCES = Path(__file__).resolve().parent.parent / "resources"


class SafetyError(Exception):
    retryable = True


def _load(name: str) -> list[str]:
    return json.loads((_RESOURCES / name).read_text(encoding="utf-8"))


def check_safety(payload: dict) -> dict:
    """Reject unsafe code and unknown links, then regenerate (AI-14 to AI-16)."""
    text = json.dumps(payload, ensure_ascii=False).lower()

    for command in _load("dangerous_commands.json"):
        if command.lower() in text:
            raise SafetyError(f"Rejected dangerous command: {command}")

    approved = _load("approved_sites.json")
    for url in re.findall(r"https?://[^\s\"')\]]+", text):
        if not any(url.startswith(site.lower()) for site in approved):
            raise SafetyError(f"Rejected unapproved link: {url}")

    return payload
