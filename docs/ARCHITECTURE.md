# System Architecture

## 1. Overview

AI Knowledge Assistant is a document-based question-answering application built using Retrieval-Augmented Generation (RAG).

Users will be able to upload documents, ask questions about their content, and receive AI-generated answers supported by relevant source references.

The system consists of three main parts:

- **Frontend:** Next.js application for document management and AI conversations.
- **Backend:** FastAPI application responsible for APIs, document processing, and AI services.
- **Database:** PostgreSQL with pgvector for storing application data and searching document embeddings.

The architecture is designed to keep the frontend, backend, database, and AI services separate and maintainable.

## 2. Technology Stack

| Technology | Responsibility |
|---|---|
| Next.js | Frontend application |
| TypeScript | Frontend type safety |
| Python | Backend and AI development |
| FastAPI | REST API development |
| PostgreSQL | Application data storage |
| pgvector | Vector storage and similarity search |
| SQLAlchemy | Database operations |
| Alembic | Database schema migrations |
| uv | Python dependency management |
| RAG | Document-based AI question answering |

## 3. Main Components

### 3.1 Frontend — `client/`

The frontend provides the user interface.

Main responsibilities:

- Upload and manage documents.
- Display document information.
- Submit questions to the AI assistant.
- Display generated answers.
- Show source references.
- Display conversation history.

**Technology:** Next.js, TypeScript, and Tailwind CSS.

### 3.2 Backend — `server/`

The backend handles application logic and connects the frontend to the database and AI services.

Main responsibilities:

- Expose REST API endpoints.
- Validate incoming requests.
- Process uploaded documents.
- Coordinate text extraction and chunking.
- Generate and manage embeddings.
- Retrieve relevant document content.
- Coordinate AI answer generation.

**Technology:** Python and FastAPI.

### 3.3 Database

PostgreSQL stores the application's structured information, while pgvector supports vector similarity search.

Expected data includes:

- Documents and their metadata.
- Extracted document chunks.
- Vector embeddings.
- Conversations and messages.
- User information, if authentication is implemented.

SQLAlchemy will handle database operations, and Alembic will manage schema changes.

## 4. Backend Organization

The backend will follow a modular structure:

```text
server/
├── app/
│   ├── api/              # API routes and endpoints
│   ├── core/             # Configuration and shared settings
│   ├── db/               # Database connection and sessions
│   ├── models/           # Database models
│   ├── schemas/          # Request and response schemas
│   ├── services/         # Application and AI services
│   │   ├── document_service.py
│   │   ├── embedding_service.py
│   │   ├── retrieval_service.py
│   │   └── rag_service.py
│   └── main.py           # FastAPI application entry point
│
├── tests/
├── pyproject.toml
└── uv.lock
```

Each module has a specific responsibility. This separation makes the code easier to maintain, test, and extend.

## 5. RAG Processing Workflow

The planned document question-answering workflow is:

1. **Document Upload:** The user uploads a supported document.
2. **Text Extraction:** The backend extracts readable text and metadata.
3. **Chunking:** The extracted text is divided into smaller segments.
4. **Embedding Generation:** Each segment is converted into a vector representation.
5. **Vector Storage:** The chunks and embeddings are stored in PostgreSQL using pgvector.
6. **Question Processing:** The user submits a question.
7. **Semantic Retrieval:** The question is embedded and used to find relevant document chunks.
8. **Context Preparation:** Retrieved passages are prepared as context for the language model.
9. **Answer Generation:** The language model generates an answer based on the retrieved context.
10. **Source References:** Relevant document information is returned alongside the answer.

## 6. Development Principles

The project will follow these principles:

- Keep frontend and backend responsibilities separate.
- Use modular services for document processing and AI operations.
- Use type hints and validation for reliable APIs.
- Keep database operations organized through SQLAlchemy.
- Store configuration and secrets in environment variables.
- Test important application and AI workflows.
- Keep documentation updated as the architecture evolves.

## 7. Current Implementation Status

The FastAPI application has been initialized with basic endpoints, and the Python environment is managed using uv.

The PostgreSQL and pgvector integration, document-processing pipeline, RAG services, and frontend are planned development stages and should not be considered complete yet.

This document describes the intended architecture and will be updated as implementation decisions evolve.