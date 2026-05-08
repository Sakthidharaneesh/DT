from fastapi import UploadFile

from app.ai_models.sarvam import SarvamClient
from app.services.cultural_service import adapt_culture

sarvam = SarvamClient()


async def translate_audio(
    file: UploadFile,
    target_lang: str,
    voice: str | None = None,
    tone: str | None = None,
) -> dict:
    """Transcribe, translate (using Sarvam), culturally adapt, and synthesize speech.

    This pipeline uses Sarvam for STT, translation, and TTS to avoid conflicts
    with other model backends.
    """
    # Transcribe using Sarvam STT
    transcript = await sarvam.speech_to_text(file)

    # Translate using Sarvam's translation model. Sarvam expects BCP-47 codes
    # so convert the human language name to the code used by Sarvam.
    target_code = sarvam.lang_code(target_lang)
    translated = await sarvam.translate(transcript, source_lang=None, target_lang=target_code)

    # Optionally perform cultural adaptation (keeps same surface API).
    localized = adapt_culture(translated, tone=tone, target_lang=target_lang)

    # Synthesize using Sarvam TTS — pass the BCP-47 target code and selected voice.
    audio_url = await sarvam.text_to_speech(localized, target_lang_code=target_code, voice=voice)

    return {
        "transcript": transcript,
        "localized_text": localized,
        "audio_url": audio_url,
    }
