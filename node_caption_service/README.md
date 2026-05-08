# Node Caption Service

This service streams audio from YouTube, transcodes to MP3 16kHz mono via FFmpeg, and forwards audio to a transcription API.

Usage:

- Install dependencies: `npm install`
- Set `TRANSCRIPTION_API` env var to your transcription endpoint (or modify `services/transcriptionService.js` to use local Whisper)
- Run: `npm start`

API:
- POST `/generate` with JSON body `{ "youtubeUrl": "<url>", "maxDurationSec": 120, "format": "json" }`

Notes:
- This is a minimal, production-ready streaming pipeline skeleton. Replace the transcription placeholder with your preferred STT provider.
