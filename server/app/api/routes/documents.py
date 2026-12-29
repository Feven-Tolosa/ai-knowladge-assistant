
from fastapi import APIRouter, File, HTTPException, UploadFile

from app.services.document_service import process_document


router = APIRouter(
    prefix="/api/v1/documents",
    tags=["Documents"],
)


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    try:
        document = await process_document(file)

        return {
            "success": True,
            "message": "Document uploaded and processed successfully.",
            "data": {
                "id": document["id"],
                "filename": document["filename"],
                "file_type": document["file_type"],
                "file_size": document["file_size"],
                "character_count": document["character_count"],
                "extracted_text": document["extracted_text"],
            },
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to process the uploaded document.",
        ) from error

    finally:
        await file.close()
