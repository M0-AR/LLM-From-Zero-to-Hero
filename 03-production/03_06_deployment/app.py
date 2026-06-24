from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import uvicorn

"""
LLM Deployment: FastAPI Server

This is a template for deploying an LLM application as a REST API.
Run with:
    pip install fastapi uvicorn pydantic
    python app.py

Then test:
    curl -X POST http://localhost:8000/chat \\
        -H "Content-Type: application/json" \\
        -d '{"message": "Hello!", "session_id": "test-123"}'
"""

app = FastAPI(
    title="LLM Chat API",
    description="Deploy your LLM as a production API",
    version="1.0.0",
)


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None
    temperature: Optional[float] = 0.7
    max_tokens: Optional[int] = 100


class ChatResponse(BaseModel):
    response: str
    session_id: str
    usage: dict


class HealthResponse(BaseModel):
    status: str
    model: str


@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint."""
    return {
        "status": "ok",
        "model": "your-llm-model-name",
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Chat with the LLM.

    In production, replace the placeholder response with actual
    model inference (local model, API call, or RAG pipeline).
    """
    # TODO: Replace with actual LLM inference
    response_text = f"You said: {request.message}"

    return ChatResponse(
        response=response_text,
        session_id=request.session_id or "new-session",
        usage={
            "prompt_tokens": len(request.message.split()),
            "completion_tokens": len(response_text.split()),
            "total_tokens": len(request.message.split())
            + len(response_text.split()),
        },
    )


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
