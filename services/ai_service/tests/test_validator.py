import pytest

from app.generation.validator import ValidationError, validate_payload
from app.providers.mock import MockProvider


@pytest.mark.parametrize(
    ("task", "expected"),
    [("quiz", "questions"), ("retest", "questions"), ("lesson_check", "questions")],
)
def test_mock_question_payloads_are_valid(task, expected):
    payload = MockProvider().generate("", task)
    assert validate_payload(task, payload) is payload
    assert len(payload[expected]) in {5, 10}


def test_outline_requires_four_to_six_topics():
    validate_payload("outline", {"topics": ["a", "b", "c", "d"]})
    with pytest.raises(ValidationError):
        validate_payload("outline", {"topics": ["a", "b"]})


def test_lesson_requires_all_five_parts():
    payload = MockProvider().generate("", "lesson")
    validate_payload("lesson", payload)
    with pytest.raises(ValidationError):
        validate_payload("lesson", {"content": {"objectives": "only one part"}})
