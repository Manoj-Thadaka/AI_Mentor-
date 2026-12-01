from .base import Provider


class MockProvider(Provider):
    """Deterministic fixture provider so tests never use real quota (AI-22)."""

    name = "mock"

    def generate(self, prompt: str, task: str) -> dict:
        questions = [
            {
                "prompt": f"Question {i + 1} about {task}",
                "options": ["A", "B", "C", "D"],
                "correct_index": i % 4,
            }
            for i in range(5 if task in {"retest", "lesson_check"} else 10)
        ]
        if task in {"quiz", "retest", "lesson_check"}:
            return {"questions": questions}
        if task == "outline":
            return {"topics": [f"Topic {i + 1}" for i in range(5)]}
        if task == "lesson":
            return {
                "content": {
                    "objectives": "What you will learn",
                    "explanation": "Core explanation",
                    "code_examples": "```python\nprint('hello')\n```",
                    "practice": "Practice tasks",
                    "summary": "Key takeaways",
                }
            }
        raise ValueError(f"Unknown task: {task}")
