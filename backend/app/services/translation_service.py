import asyncio
from app.ai_models.mt5 import Mt5Translator
from app.ai_models.sarvam import SarvamClient
from app.config.settings import get_settings

translator = Mt5Translator()
sarvam = SarvamClient()
settings = get_settings()


async def translate_text(text: str, source_lang: str | None, target_lang: str) -> str:
    """Async translation entrypoint.

    Preference order:
    1. Sarvam (if `SARVAM_API_KEY` is present)
    2. Small pair-specific OPUS-MT models for common pairs
    3. Local MT5 translator
    """
    if not text:
        return ""

    # Use Sarvam when an API key is configured (fast and reliable for production)
    if settings.sarvam_api_key:
        try:
            target_code = sarvam.lang_code(target_lang)
            source_code = sarvam.lang_code(source_lang) if source_lang else None
            return await sarvam.translate(text, source_code, target_code)
        except Exception:
            # If Sarvam fails, continue to local options
            pass

    # Try a lightweight OPUS-MT model for common EN->HI use-case in a thread
    def _sync_translate():
        try:
            src = (source_lang or "").lower()
            if target_lang.lower() in {"hindi", "hi"} and (
                not src or src in {"auto", "auto detect", "english", "en"}
            ):
                try:
                    from transformers import pipeline

                    model_name = "Helsinki-NLP/opus-mt-en-hi"
                    p = pipeline("translation", model=model_name)
                    result = p(text, max_length=512)
                    return result[0].get("translation_text") or text
                except Exception:
                    pass

            # Fallback to local MT5 translator (blocking call)
            return translator.translate(text, source_lang=source_lang, target_lang=target_lang)
        except Exception:
            return text

    return await asyncio.to_thread(_sync_translate)
