from fastapi import UploadFile
import logging
import traceback

from app.ai_models.ocr import extract_text
from app.services.translation_service import translate_text
from app.services.cultural_service import adapt_culture

logger = logging.getLogger(__name__)


async def translate_document(file: UploadFile, target_lang: str) -> dict:
    """Extract text from document, auto-detect source language, translate and adapt.

    This wrapper adds defensive error handling so failures in OCR/extraction are
    returned as structured debug output for easier troubleshooting during development.
    """
    try:
        text = extract_text(file)
        # Pass None to let the translator auto-detect the source language
        translated = await translate_text(text, source_lang=None, target_lang=target_lang)
        localized = adapt_culture(translated, tone=None, target_lang=target_lang)
        return {
            "extracted_text": text,
            "localized_text": localized,
            "note": "Document rebuild pipeline should preserve layout.",
        }
    except Exception as exc:
        tb = traceback.format_exc()
        logger.exception("Document translation failed")
        return {
            "error": "document_translation_failed",
            "message": str(exc),
            "traceback": tb,
        }
