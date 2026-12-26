# Contributing to AI Knowledge Assistant

Thank you for your interest in contributing to AI Knowledge Assistant!

This project is being developed collaboratively to explore practical AI engineering, document processing, vector databases, and Retrieval-Augmented Generation (RAG).

## Getting Started

### Prerequisites

- Python 3.11+
- uv
- Node.js 22+
- PostgreSQL with pgvector
- Docker Desktop
- Git

### Project Setup

**1. Clone the repository**

```bash
git clone <repository-url>
cd ai-knowledge-assistant
```

**2. Set up the backend**

```bash
cd server
uv sync
```

**3. Start the backend**

```bash
uv run fastapi dev app/main.py
```

**4. Start the database**

From the project root:

```bash
docker compose up -d
```

**5. Set up the frontend**

```bash
cd client
npm install
npm run dev
```

Database integration and frontend implementation are still in progress. Follow the project documentation for the latest setup instructions.

## Development Guidelines

- Follow the existing project architecture.
- Write clean, readable, and maintainable code.
- Use TypeScript for frontend development.
- Use Python type hints and Pydantic for backend validation.
- Avoid unnecessary dependencies.
- Write tests for new functionality.
- Document important technical decisions.
- Never commit environment files, API keys, or credentials.

## Contribution Workflow

1. Check the development roadmap.
2. Choose an available task or discuss a new idea.
3. Create a feature branch.
4. Implement and test your changes.
5. Submit a pull request with a clear description.

### Branch Naming

Examples:

- `feature/document-upload`
- `feature/rag-pipeline`
- `fix/database-connection`
- `docs/api-documentation`

## Communication

For major architectural changes or new features, discuss the proposal with the project maintainers before implementation.

Thank you for helping build AI Knowledge Assistant!