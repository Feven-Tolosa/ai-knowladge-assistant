# API Documentation

## 1. Overview

The AI Knowledge Assistant backend uses FastAPI to expose REST API endpoints.

The API connects the Next.js frontend with document-processing services, PostgreSQL, vector search, and the RAG pipeline.

**Base URL (development):**

```text
http://127.0.0.1:8000
```

**Interactive API documentation:**

```text
http://127.0.0.1:8000/docs
```

The endpoint descriptions below are proposed API specifications unless explicitly identified as implemented.

## 2. Current Endpoints

### GET /

**Purpose:** Serves the application dashboard as an HTML page.

**Response:** HTML document (`text/html`).

**Status:** Implemented.

### GET /health

**Purpose:** Checks whether the backend application is running.

**Response:**

```json
{
  "status": "healthy",
  "application": "AI Knowledge Assistant"
}
```

**Status:** Implemented.

### GET /api/v1/project

**Purpose:** Returns project information, status, and technology stack.

**Response:**

```json
{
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
    "TypeScript"
  ]
}
```

**Status:** Implemented.

## 3. Planned API Endpoints

### 3.1 Document Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/documents/upload` | Upload a document |
| GET | `/api/v1/documents` | List uploaded documents |
| GET | `/api/v1/documents/{document_id}` | Get document details |
| DELETE | `/api/v1/documents/{document_id}` | Delete a document |

**Document upload**

`POST /api/v1/documents/upload`

Content type: `multipart/form-data`

Request field:

- `file`: Document file (PDF, DOCX, or TXT)

Proposed response:

```json
{
  "id": "document-uuid",
  "filename": "sample.pdf",
  "status": "processing"
}
```

### 3.2 AI Question Answering

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/chat/ask` | Ask a question about uploaded documents |
| GET | `/api/v1/chat/conversations` | List conversations |
| GET | `/api/v1/chat/conversations/{conversation_id}` | Get conversation messages |
| DELETE | `/api/v1/chat/conversations/{conversation_id}` | Delete a conversation |

**Ask a question**

`POST /api/v1/chat/ask`

Proposed request:

```json
{
  "question": "What are the main topics in this document?",
  "document_ids": ["document-uuid"],
  "conversation_id": null
}
```

Proposed response:

```json
{
  "answer": "The document discusses ...",
  "conversation_id": "conversation-uuid",
  "sources": [
    {
      "document_id": "document-uuid",
      "filename": "sample.pdf",
      "page_number": 3,
      "chunk_id": "chunk-uuid",
      "content": "Relevant source passage..."
    }
  ]
}
```

The response should include source references supporting the generated answer.

### 3.3 Processing Status

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/documents/{document_id}/status` | Check document processing status |

Proposed status values:

- `uploaded`
- `processing`
- `completed`
- `failed`

## 4. Standard Response and Error Handling

The API should use appropriate HTTP status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access denied |
| 404 | Resource not found |
| 422 | Request validation failed |
| 500 | Internal server error |

Example error response:

```json
{
  "detail": "Document not found."
}
```

## 5. API Design Principles

- Use RESTful endpoint conventions.
- Organize endpoints under `/api/v1`.
- Validate requests using Pydantic schemas.
- Return consistent JSON responses.
- Use appropriate HTTP status codes.
- Handle errors clearly.
- Protect user-owned documents and conversations if authentication is implemented.
- Keep API logic separate from business and AI services.

## 6. API Development Guidelines

When adding a new endpoint:

1. Define its purpose and expected behavior.
2. Create request and response schemas.
3. Implement the endpoint in the appropriate API module.
4. Move business logic into service modules.
5. Handle errors and validate inputs.
6. Add tests.
7. Update this documentation.

## 7. Future API Improvements

- Authentication and authorization.
- Document processing progress.
- Streaming AI responses.
- Pagination for documents and conversations.
- Rate limiting.
- API versioning and deprecation policies.
- More detailed API tests.

**Note:** Only the root, health, and project endpoints are currently implemented. The other endpoints are proposed and should be updated as they are developed.