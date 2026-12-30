
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.responses import HTMLResponse
from app.api.routes.documents import router as documents_router

from app.utils import transport
from app.utils import session

from app.api.routes.documents import router as documents_router

app = FastAPI(
    title="AI Knowledge Assistant API",
    description="Document-based AI question answering using RAG.",
    version="1.0.0",
)

app.include_router(documents_router)


@app.get("/", response_class=HTMLResponse, tags=["General"])
async def dashboard():
    return """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AI Knowledge Assistant</title>
        <style>
            * { box-sizing: border-box; }
            body {
                margin: 0;
                padding: 50px 20px;
                font-family: Arial, sans-serif;
                background: #0b1120;
                color: #e5e7eb;
            }
            .container { max-width: 950px; margin: auto; }
            .hero {
                padding: 45px;
                border: 1px solid #26344b;
                border-radius: 18px;
                background: linear-gradient(135deg, #14243c, #101827);
            }
            .tag {
                color: #38bdf8;
                font-size: 13px;
                letter-spacing: 2px;
                text-transform: uppercase;
            }
            h1 { font-size: 38px; margin: 18px 0; }
            .description {
                color: #a8b4c7;
                line-height: 1.7;
                max-width: 650px;
            }
            .status {
                display: inline-block;
                margin-top: 22px;
                padding: 10px 15px;
                border-radius: 30px;
                background: #123b32;
                color: #4ade80;
                font-size: 14px;
            }
            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 18px;
                margin-top: 25px;
            }
            .card {
                padding: 25px;
                border: 1px solid #26344b;
                border-radius: 14px;
                background: #111c2e;
            }
            .card h3 { margin-top: 0; color: #38bdf8; }
            .card p { color: #a8b4c7; line-height: 1.6; }
            .links { margin-top: 30px; display: flex; gap: 15px; flex-wrap: wrap; }
            a {
                display: inline-block;
                padding: 13px 19px;
                border-radius: 8px;
                background: #0284c7;
                color: white;
                text-decoration: none;
                font-weight: bold;
            }
            a.secondary { background: #26344b; }
            footer { margin-top: 45px; color: #718096; font-size: 13px; }
            @media (max-width: 600px) {
                body { padding: 25px 15px; }
                .hero { padding: 25px; }
                h1 { font-size: 29px; }
            }
        </style>
    </head>
    <body>
        <main class="container">
            <section class="hero">
                <div class="tag">AI Engineering Project</div>
                <h1>AI Knowledge Assistant</h1>
                <p class="description">
                    An AI-powered document question-answering system.
                    Upload documents, ask questions, and receive intelligent,
                    context-aware answers supported by source references.
                </p>
                <div class="status">● API is running</div>
            </section>

            <section class="grid">
                <div class="card">
                    <h3>Document Intelligence</h3>
                    <p>Designed to extract and process information from uploaded documents.</p>
                </div>
                <div class="card">
                    <h3>Semantic Search</h3>
                    <p>Designed to retrieve relevant information using vector embeddings.</p>
                </div>
                <div class="card">
                    <h3>RAG Pipeline</h3>
                    <p>Planned retrieval-augmented generation for grounded AI responses.</p>
                </div>
            </section>

            <section class="card" style="margin-top: 20px;">
                <h3>Technology Stack</h3>
                <p>Python · FastAPI · PostgreSQL · pgvector · Next.js · TypeScript</p>
            </section>

            <div class="links">
                <a href="/docs">Explore API Documentation →</a>
                <a href="/health" class="secondary">Health Check</a>
            </div>

            <footer>
                AI Knowledge Assistant · Version 1.0.0 · Currently in development
            </footer>
        </main>
    </body>
    </html>
    """


@app.get("/health", tags=["System"])
async def health_check():
    title="AI Knowledge Assistant API",
    description="Document-based AI question answering using RAG.",
    version="1.0.0",



@app.get("/", response_class=HTMLResponse, tags=["General"])
async def dashboard():
    return """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AI Knowledge Assistant</title>
        <style>
            * { box-sizing: border-box; }
            body {
                margin: 0;
                padding: 50px 20px;
                font-family: Arial, sans-serif;
                background: #0b1120;
                color: #e5e7eb;
            }
            .container { max-width: 950px; margin: auto; }
            .hero {
                padding: 45px;
                border: 1px solid #26344b;
                border-radius: 18px;
                background: linear-gradient(135deg, #14243c, #101827);
            }
            .tag {
                color: #38bdf8;
                font-size: 13px;
                letter-spacing: 2px;
                text-transform: uppercase;
            }
            h1 { font-size: 38px; margin: 18px 0; }
            .description {
                color: #a8b4c7;
                line-height: 1.7;
                max-width: 650px;
            }
            .status {
                display: inline-block;
                margin-top: 22px;
                padding: 10px 15px;
                border-radius: 30px;
                background: #123b32;
                color: #4ade80;
                font-size: 14px;
            }
            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 18px;
                margin-top: 25px;
            }
            .card {
                padding: 25px;
                border: 1px solid #26344b;
                border-radius: 14px;
                background: #111c2e;
            }
            .card h3 { margin-top: 0; color: #38bdf8; }
            .card p { color: #a8b4c7; line-height: 1.6; }
            .links { margin-top: 30px; display: flex; gap: 15px; flex-wrap: wrap; }
            a {
                display: inline-block;
                padding: 13px 19px;
                border-radius: 8px;
                background: #0284c7;
                color: white;
                text-decoration: none;
                font-weight: bold;
            }
            a.secondary { background: #26344b; }
            footer { margin-top: 45px; color: #718096; font-size: 13px; }
            @media (max-width: 600px) {
                body { padding: 25px 15px; }
                .hero { padding: 25px; }
                h1 { font-size: 29px; }
            }
        </style>
    </head>
    <body>
        <main class="container">
            <section class="hero">
                <div class="tag">AI Engineering Project</div>
                <h1>AI Knowledge Assistant</h1>
                <p class="description">
                    An AI-powered document question-answering system.
                    Upload documents, ask questions, and receive intelligent,
                    context-aware answers supported by source references.
                </p>
                <div class="status">● API is running</div>
            </section>

            <section class="grid">
                <div class="card">
                    <h3>Document Intelligence</h3>
                    <p>Designed to extract and process information from uploaded documents.</p>
                </div>
                <div class="card">
                    <h3>Semantic Search</h3>
                    <p>Designed to retrieve relevant information using vector embeddings.</p>
                </div>
                <div class="card">
                    <h3>RAG Pipeline</h3>
                    <p>Planned retrieval-augmented generation for grounded AI responses.</p>
                </div>
            </section>

            <section class="card" style="margin-top: 20px;">
                <h3>Technology Stack</h3>
                <p>Python · FastAPI · PostgreSQL · pgvector · Next.js · TypeScript</p>
            </section>

            <div class="links">
                <a href="/docs">Explore API Documentation →</a>
                <a href="/health" class="secondary">Health Check</a>
            </div>

            <footer>
                AI Knowledge Assistant · Version 1.0.0 · Currently in development
            </footer>
        </main>
    </body>
    </html>
    """


@app.get("/health", tags=["System"])
async def health_check():
    return {
        "status": "healthy",
        "application": "AI Knowledge Assistant",
        "status": "healthy",
        "application": "AI Knowledge Assistant",
    }


@app.get("/api/v1/project", tags=["Project"])

@app.get("/api/v1/project", tags=["Project"])
async def project_info():
    return {
        "name": "AI Knowledge Assistant",
        "version": "1.0.0",
        "architecture": "Retrieval-Augmented Generation",
        "status": "in development",
        "technologies": [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "pgvector",
            "Next.js",
            "TypeScript",
        ],
        "name": "AI Knowledge Assistant",
        "version": "1.0.0",
        "architecture": "Retrieval-Augmented Generation",
        "status": "in development",
        "technologies": [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "pgvector",
            "Next.js",
            "TypeScript",
        ],
    }
