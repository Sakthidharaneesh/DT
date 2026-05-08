from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, HttpUrl
import asyncio

from app.services.caption_service import generate_captions, CaptionFormat
from app.utils.sanitize import sanitize_text

router = APIRouter()


class CaptionRequest(BaseModel):
    youtube_url: HttpUrl
    format: CaptionFormat = CaptionFormat.JSON


class CaptionResponse(BaseModel):
    status: str
    message: str
    data: dict | None = None
    error: str | None = None


@router.post("/generate")
async def generate_captions_route(payload: CaptionRequest) -> CaptionResponse:
    """
    Generate captions from a YouTube video URL.
    
    - **youtube_url**: Valid YouTube URL (youtube.com or youtu.be)
    - **format**: Output format - "json" or "srt" (default: json)
    
    Returns:
    - Captions as JSON segments or SRT text
    - Includes timestamps, text, and confidence scores
    """
    try:
        if not payload.youtube_url:
            raise HTTPException(status_code=400, detail="YouTube URL is required")

        # Convert URL to string
        url_str = str(payload.youtube_url)
        
        # Validate and generate captions
        result = await generate_captions(url_str, format=payload.format)
        
        return CaptionResponse(
            status="success",
            message="Captions generated successfully",
            data=result
        )
    
    except ValueError as e:
        return CaptionResponse(
            status="error",
            message="Invalid input",
            error=str(e)
        )
    except RuntimeError as e:
        return CaptionResponse(
            status="error",
            message="Processing failed",
            error=str(e)
        )
    except Exception as e:
        return CaptionResponse(
            status="error",
            message="An unexpected error occurred",
            error=str(e)
        )


@router.get("/formats")
async def get_supported_formats() -> dict:
    """Get list of supported caption formats."""
    return {
        "formats": [fmt.value for fmt in CaptionFormat],
        "description": {
            "json": "JSON format with segments containing start, end, and text",
            "srt": "SRT subtitle format compatible with video players"
        }
    }
