
from fastapi import FastAPI

app = FastAPI(
    title="AI Knowledge Assistant",
    description="An AI-powered document question-answering system",
    version="1.0.0"
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to AI Knowledge Assistant!",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
