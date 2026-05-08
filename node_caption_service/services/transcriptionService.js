const axios = require('axios');
const FormData = require('form-data');

// transcribeBuffer: sends buffer to an external transcription API (placeholder)
// For production, replace with local Whisper server or OpenAI Speech-to-Text
async function transcribeBuffer(buffer, opts = {}) {
  const { onProgress } = opts;

  // Placeholder: send to an example external endpoint that accepts multipart/form-data
  const form = new FormData();
  form.append('file', buffer, { filename: 'audio.mp3', contentType: 'audio/mpeg' });

  // Example: expects a JSON response with segments and srt
  const endpoint = process.env.TRANSCRIPTION_API || 'https://api.example.com/transcribe';

  const headers = Object.assign({}, form.getHeaders());

  const resp = await axios.post(endpoint, form, { headers, maxContentLength: Infinity, maxBodyLength: Infinity });
  // Return the body directly
  return resp.data;
}

module.exports = { transcribeBuffer };
