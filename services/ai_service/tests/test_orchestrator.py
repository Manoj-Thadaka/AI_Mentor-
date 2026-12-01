from app.generation import GenerationError, generate
from app.schemas import GenerationRequest


def test_generate_with_mock_provider():
    request = GenerationRequest(
        task="outline",
        skillKey="python",
        level=2,
        promptVersion="v1",
    )
    result = generate(request)
    assert result.success is True
    assert result.provider == "mock"
    assert 4 <= len(result.data["topics"]) <= 6


def test_personal_fields_are_rejected():
    try:
        GenerationRequest(
            task="lesson",
            skillKey="python",
            level=1,
            promptVersion="v1",
            email="learner@example.com",
        )
    except Exception as exc:
        assert "extra" in str(exc).lower()
    else:
        raise AssertionError("personal data field was accepted")


def test_unknown_task_fails_friendly():
    request = GenerationRequest(
        task="quiz", skillKey="python", level=1, promptVersion="v1"
    )
    request.task = "unknown"  # type: ignore[assignment]
    try:
        generate(request)
    except GenerationError as exc:
        assert str(exc) == "Try again in a moment"
    else:
        raise AssertionError("unknown task should fail")
