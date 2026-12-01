import pytest

from app.generation.safety import SafetyError, check_safety


def test_approved_link_is_allowed():
    payload = {"content": {"explanation": "See https://docs.python.org/3 for details."}}
    assert check_safety(payload) is payload


def test_unknown_link_is_rejected():
    with pytest.raises(SafetyError, match="unapproved link"):
        check_safety({"content": {"explanation": "Visit https://unknown.example.org"}})


def test_dangerous_command_is_rejected():
    with pytest.raises(SafetyError, match="dangerous command"):
        check_safety({"content": {"code_examples": "rm -rf /tmp/data"}})
