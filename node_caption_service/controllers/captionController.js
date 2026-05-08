const { streamAudioFromYouTube } = require('../services/downloadService');
const { transcribeBuffer } = require('../services/transcriptionService');
const LRU = require('lru-cache');
const { PassThrough } = require('stream');

const cache = new LRU({ max: 200, ttl: 1000 * 60 * 60 }); // 1h

function bufferStream(stream, maxBytes = 30 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    stream.on('data', (c) => {
      chunks.push(c);
      total += c.length;
      if (total > maxBytes) {
        reject(new Error('Audio exceeds allowed size'));
        stream.destroy();
      }
    });
    stream.on('end', () => resolve(Buffer.concat(chunks, total)));
    stream.on('error', (err) => reject(err));
  });
}

async function generateCaptions(req, res) {
  const { youtubeUrl, maxDurationSec = 120, format = 'json' } = req.body || {};
  if (!youtubeUrl) return res.status(400).json({ status: 'error', message: 'youtubeUrl required' });

  const key = `${youtubeUrl}::${maxDurationSec}::${format}`;
  const cached = cache.get(key);
  if (cached) {
    console.log('cache hit', key);
    return res.json({ status: 'success', message: 'cached captions', data: cached });
  }

  try {
    console.log('start pipeline', { youtubeUrl, maxDurationSec });

    const ffOut = await streamAudioFromYouTube(youtubeUrl, {
      maxDurationSec,
      onProgress: (p) => console.debug('ffmpeg progress', p),
    });

    // buffer the stream (bounded)
    const audioBuffer = await bufferStream(ffOut, 30 * 1024 * 1024);
    console.log('audio buffered', audioBuffer.length);

    // Transcribe
    const result = await transcribeBuffer(audioBuffer, { onProgress: (p) => console.debug('transcribe', p) });

    const responseData = {
      segments: result.segments || [],
      captions: format === 'srt' ? result.srt : result.json || { segments: result.segments || [] },
      format,
      video_duration: result.duration || null,
      segment_count: (result.segments || []).length,
    };

    cache.set(key, responseData);
    console.log('pipeline complete', { youtubeUrl, count: responseData.segment_count });
    return res.json({ status: 'success', message: 'Captions generated', data: responseData });
  } catch (err) {
    console.error('pipeline error', err.message || err);
    return res.status(500).json({ status: 'error', message: 'Processing failed', error: err.message || String(err) });
  }
}

module.exports = { generateCaptions };
