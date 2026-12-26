# Database Design

## 1. Overview

The AI Knowledge Assistant uses PostgreSQL as its primary relational database and pgvector for storing and searching vector embeddings.

The database is designed to manage uploaded documents, extracted text chunks, embeddings, and AI conversations.

SQLAlchemy will be used for database operations, while Alembic will manage database schema migrations.

**Status:** Proposed database design. Implementation is pending.

## 2. Technologies

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational data storage |
| pgvector | Vector storage and similarity search |
| SQLAlchemy | ORM and database operations |
| Alembic | Database migrations |
| Psycopg | PostgreSQL database driver |

## 3. Proposed Database Entities

### 3.1 Users

Stores application user information if authentication is implemented.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| email | VARCHAR | User email |
| full_name | VARCHAR | User's name |
| created_at | TIMESTAMP | Creation date |

### 3.2 Documents

Stores information about uploaded documents.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Document owner |
| filename | VARCHAR | Original filename |
| file_type | VARCHAR | Document format |
| file_path | TEXT | Stored file location |
| status | VARCHAR | Processing status |
| created_at | TIMESTAMP | Upload date |

### 3.3 Document Chunks

Stores extracted and segmented document text.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| document_id | UUID | Related document |
| content | TEXT | Extracted text segment |
| chunk_index | INTEGER | Position in document |
| page_number | INTEGER | Source page, when available |
| created_at | TIMESTAMP | Creation date |

### 3.4 Embeddings

Stores vector representations of document chunks.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| chunk_id | UUID | Related document chunk |
| embedding | VECTOR | Numerical vector representation |
| model_name | VARCHAR | Embedding model identifier |
| created_at | TIMESTAMP | Creation date |

The vector dimension must match the selected embedding model.

### 3.5 Conversations

Stores user conversation sessions.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Conversation owner |
| title | VARCHAR | Conversation title |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

### 3.6 Messages

Stores questions and AI-generated responses.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| conversation_id | UUID | Related conversation |
| role | VARCHAR | User or assistant |
| content | TEXT | Message content |
| created_at | TIMESTAMP | Creation date |

Source references for assistant answers should also be stored so that citations can be retrieved and displayed later.

## 4. Entity Relationships

The proposed relationships are:

- One user can own multiple documents.
- One user can have multiple conversations.
- One document can contain multiple chunks.
- Each chunk can have an associated embedding.
- One conversation can contain multiple messages.
- Assistant messages can reference multiple source chunks.

Foreign keys will maintain relationships between the entities.

## 5. Vector Search

The pgvector extension enables similarity search over document embeddings.

When a user asks a question:

1. Convert the question into an embedding.
2. Compare it with stored document embeddings.
3. Retrieve the most relevant chunks.
4. Pass the retrieved content to the RAG pipeline.
5. Return an answer with source references.

The final vector index and similarity operator will be selected based on the embedding model, dataset size, and retrieval requirements.

## 6. Database Design Considerations

- Use UUID identifiers for primary keys.
- Add indexes to frequently queried fields.
- Use foreign keys to maintain data integrity.
- Store file contents outside the database when appropriate; keep their storage references in the database.
- Store embedding model information to support future model changes.
- Preserve document and page metadata for source citations.
- Use database migrations for schema changes.
- Configure database credentials through environment variables.

## 7. Future Improvements

- Document access permissions.
- Document processing error tracking.
- Embedding model version management.
- Improved vector indexing and retrieval performance.
- Conversation source-reference management.
- Database backup and recovery strategy.

**Note:** This document describes the initial database design. Fields and relationships change as implementation progresses.