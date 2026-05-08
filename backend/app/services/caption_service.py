"""
Video captioning service for YouTube videos.
Handles transcription using OpenAI Whisper and caption generation.
"""

from enum import Enum
from fastapi import HTTPException
import json

from app.ai_models.whisper import WhisperClient
from app.utils.subtitles import build_srt
from app.utils.youtube import is_youtube_url


class CaptionFormat(str, Enum):
    """Supported caption output formats."""
    JSON = "json"
    SRT = "srt"


class CaptioningService:
    """Service for generating captions from video URLs."""
    
    def __init__(self):
        self.whisper = WhisperClient()
    
    async def generate_captions(
        self, 
        url: str, 
        format: CaptionFormat = CaptionFormat.JSON
    ) -> dict:
        """
        Generate captions from a YouTube video URL.
        
        Args:
            url: YouTube video URL
            format: Output format (json or srt)
            
        Returns:
            Dictionary containing:
            - segments: List of caption segments with timestamps
            - captions: Formatted captions (json or srt)
            - format: Output format used
            - video_duration: Estimated video duration
            
        Raises:
            ValueError: If URL is invalid
            RuntimeError: If processing fails
        """
        
        # Validate URL
        if not url or not isinstance(url, str):
            raise ValueError("YouTube URL is required")
        
        if not is_youtube_url(url):
            raise ValueError("Invalid YouTube URL. Please provide a valid youtube.com or youtu.be link")
        
        try:
            # Transcribe video using Whisper
            segments = await self.whisper.transcribe(file=None, url=url)
            
            if not segments:
                raise RuntimeError("Failed to transcribe video. Video may have no audio or be unavailable.")
            
            # Calculate video duration from segments
            video_duration = max(segment["end"] for segment in segments) if segments else 0
            
            # Format captions based on requested format
            if format == CaptionFormat.SRT:
                captions = build_srt(segments)
            else:  # JSON format
                captions = {
                    "segments": segments,
                    "stats": {
                        "total_segments": len(segments),
                        "duration": video_duration
                    }
                }
            
            return {
                "segments": segments,
                "captions": captions,
                "format": format.value,
                "video_duration": video_duration,
                "segment_count": len(segments)
            }
        
        except ValueError as e:
            raise
        except Exception as e:
            error_msg = str(e)
            
            if "429" in error_msg or "rate" in error_msg.lower():
                raise RuntimeError("Rate limited. Please try again later.")
            elif "not found" in error_msg.lower() or "unavailable" in error_msg.lower():
                raise RuntimeError("Video not found or unavailable. Check the URL and try again.")
            elif "no audio" in error_msg.lower():
                raise RuntimeError("Video has no audio track or audio is not accessible.")
            else:
                raise RuntimeError(f"Transcription failed: {error_msg}")


# Create singleton instance
_service = None


def get_captioning_service() -> CaptioningService:
    """Get or create the captioning service."""
    global _service
    if _service is None:
        _service = CaptioningService()
    return _service


async def generate_captions(
    url: str, 
    format: CaptionFormat = CaptionFormat.JSON
) -> dict:
    """
    Convenience function to generate captions.
    """
    service = get_captioning_service()
    return await service.generate_captions(url, format)
