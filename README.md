# AI Knowledge Assistant

**Ask questions about your documents. Get intelligent, source-based answers.**

AI Knowledge Assistant is an AI-powered application that allows users to upload documents, ask questions about their contents, and receive accurate, context-aware answers supported by source references.

Built using **Retrieval-Augmented Generation (RAG)**, the application retrieves relevant information from uploaded documents before generating answers, helping reduce generic or unsupported AI responses.

## Tech Stack

| Technology | Purpose                                  |
| ---------- | ---------------------------------------- |
| Python     | Core backend and AI development          |
| FastAPI    | Backend API development                  |
| Next.js    | Frontend application                     |
| TypeScript | Type-safe frontend development           |
| PostgreSQL | Relational database                      |
| pgvector   | Vector storage and similarity search     |
| SQLAlchemy | Database interaction                     |
| Alembic    | Database migrations                      |
| uv         | Python project and dependency management |
| RAG        | Retrieval-Augmented Generation           |

## How It Works

1. **Upload:** Users upload documents such as PDF, DOCX, and TXT.
2. **Extract:** Extract text and document metadata.
3. **Chunk:** Divide documents into smaller, meaningful text segments.
4. **Embed:** Convert text chunks into numerical vector representations.
5. **Store:** Save document information and embeddings in PostgreSQL using pgvector.
6. **Retrieve:** Find relevant passages based on the user's question.
7. **Generate:** Use an LLM to generate answers grounded in retrieved information, with source citations.

## Key Features

- **Document Upload:** Upload and manage multiple documents.
- **AI Question Answering:** Ask natural-language questions about uploaded documents.
- **Semantic Search:** Find relevant information based on meaning rather than exact keywords.
- **Source Citations:** Identify the documents and pages supporting generated answers.
- **Context-Aware Responses:** Generate answers using retrieved document content.
- **Conversation History:** Keep track of previous questions and answers.
- **Multi-Document Search:** Retrieve information across multiple uploaded documents.

## Project Structure

```text
ai-knowledge-assistant/
│
├── client/                 # Next.js frontend
│
├── server/                 # FastAPI backend
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── pyproject.toml
│   └── uv.lock
│
├── docs/
├── docker-compose.yml
└── README.md
```

## Core Concepts

This project explores several important AI engineering concepts:

- **Retrieval-Augmented Generation (RAG):** Combining information retrieval with language generation to produce context-based answers.
- **Embeddings:** Representing text as numerical vectors that capture semantic meaning.
- **Vector Search:** Finding relevant content through similarity between embeddings.
- **Document Chunking:** Splitting large documents into manageable segments while preserving useful context.
- **Prompt Engineering:** Guiding language models to generate relevant and grounded responses.
- **RAG Evaluation:** Measuring retrieval relevance and answer quality.

## Development Roadmap

- [ ] Backend and database integration.
- [ ] Document upload and text extraction.
- [ ] Text chunking and embedding generation.
- [ ] Vector storage and semantic search.
- [ ] RAG pipeline implementation.
- [ ] AI-powered question-answering API.
- [ ] Source citations and conversation history.
- [ ] Next.js frontend integration.
- [ ] Testing and RAG evaluation.
- [ ] Deployment and documentation.

## Development Log

Learning and implementation notes will be documented as the project evolves.

Each milestone will highlight the concepts explored, technical challenges, and engineering decisions made along the way.

## Project Goal

The goal is to build a practical AI application while developing a deeper understanding of modern AI engineering, backend architecture, vector databases, and Retrieval-Augmented Generation.

**Status: Currently in development.**

## Documentation

Explore the project documentation to understand its architecture, implementation, and contribution guidelines.

- [System Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Database Design](docs/DATABASE_DESIGN.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Contribution Guidelines](docs/CONTRIBUTING.md)

New contributors are encouraged to read the architecture and development roadmap before starting.