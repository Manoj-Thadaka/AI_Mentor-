from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["service"] == "ai-service"


def test_generate_endpoint_with_mock():
    response = client.post(
        "/generate/quiz",
        json={"skillKey": "docker", "level": 2, "promptVersion": "v1"},
    )
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]["questions"]) == 10
