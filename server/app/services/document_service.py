
from io import BytesIO
from pathlib import Path
from uuid import uuid4

from docx import Document
from pypdf import PdfReader
from fastapi import UploadFile


STORAGE_DIR = (
    Path(__file__).resolve().parents[2]
    / "storage"
    / "documents"
)

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


def extract_text(content: bytes, extension: str) -> str:
    """Extract text from supported document formats."""

    if extension == ".pdf":
        reader = PdfReader(BytesIO(content))
        text = "\n".join(
            page.extract_text() or ""
            for page in reader.pages
        )

    elif extension == ".docx":
        document = Document(BytesIO(content))
        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )

    elif extension == ".txt":
        text = content.decode("utf-8-sig")

    else:
        raise ValueError("Unsupported document format.")

    return text.strip()


async def process_document(file: UploadFile) -> dict:
    """Validate, save, and extract text from an uploaded document."""

    extension = Path(file.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError("Only PDF, DOCX, and TXT files are supported.")

    content = await file.read()

    if not content:
        raise ValueError("The uploaded file is empty.")

    if len(content) > MAX_FILE_SIZE:
        raise ValueError("File size must not exceed 10 MB.")

    document_id = str(uuid4())
    stored_filename = f"{document_id}{extension}"

    STORAGE_DIR.mkdir(parents=True, exist_ok=True)

    file_path = STORAGE_DIR / stored_filename

    try:
        extracted_text = extract_text(content, extension)

        if not extracted_text:
            raise ValueError(
                "No readable text was found in this document."
            )

        file_path.write_bytes(content)

        return {
            "id": document_id,
            "filename": file.filename,
            "stored_filename": stored_filename,
            "file_path": str(file_path),
            "file_size": len(content),
            "file_type": extension.lstrip("."),
            "extracted_text": extracted_text,
            "character_count": len(extracted_text),
        }

    except Exception:
        file_path.unlink(missing_ok=True)
        raise
