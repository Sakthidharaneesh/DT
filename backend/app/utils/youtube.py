from __future__ import annotations

import asyncio
import shutil
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory


def is_youtube_url(url: str) -> bool:
    lowered = url.lower()
    return "youtube.com" in lowered or "youtu.be" in lowered


async def download_youtube_audio(url: str) -> Path:
    """Download YouTube audio to a temporary file for Whisper transcription."""
    try:
        import yt_dlp
    except Exception as exc:
        raise RuntimeError("yt-dlp is required to process YouTube URLs") from exc

    def _download() -> Path:
        with TemporaryDirectory() as temp_dir:
            output_template = str(Path(temp_dir) / "audio.%(ext)s")
            options = {
                "format": "bestaudio/best",
                "outtmpl": output_template,
                "noplaylist": True,
                "quiet": True,
                "no_warnings": True,
            }

            with yt_dlp.YoutubeDL(options) as ydl:
                info = ydl.extract_info(url, download=True)
                downloaded = Path(ydl.prepare_filename(info))

                if not downloaded.exists():
                    mp3_candidate = downloaded.with_suffix(".mp3")
                    if mp3_candidate.exists():
                        downloaded = mp3_candidate
                if not downloaded.exists():
                    raise RuntimeError("Failed to download YouTube audio")

                suffix = downloaded.suffix or ".mp3"
                with NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
                    shutil.copyfile(downloaded, temp_file.name)
                    return Path(temp_file.name)

    return await asyncio.to_thread(_download)
