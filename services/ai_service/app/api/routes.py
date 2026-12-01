from fastapi import APIRouter
from fastapi.responses import JSONResponse

from ..generation import GenerationError, ValidationError, generate
from ..schemas import GenerationRequest

router = APIRouter()


@router.post("/generate/{task}")
def generate_content(task: str, request: GenerationRequest):
    """One route per generated artefact; the path task is authoritative."""
    normalized = request.model_copy(update={"task": task})
    try:
        return generate(normalized)
    except ValidationError as exc:
        return JSONResponse(
            status_code=422,
            content={
                "success": False,
                "error": {"code": "AI_VALIDATION_ERROR", "message": str(exc), "details": []},
            },
        )
    except GenerationError as exc:
        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": {
                    "code": "SERVICE_UNAVAILABLE",
                    "message": str(exc),
                    "details": exc.details,
                },
            },
        )
