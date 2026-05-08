const ytdl = require('ytdl-core');
const cp = require('child_process');
const ffmpegPath = require('ffmpeg-static');
const { PassThrough } = require('stream');

// streamAudioFromYouTube: returns a Readable stream of mp3 16k mono trimmed to maxDurationSec
function streamAudioFromYouTube(youtubeUrl, opts = {}) {
  const { maxDurationSec = 120, onProgress } = opts;

  return new Promise(async (resolve, reject) => {
    try {
      const info = await ytdl.getInfo(youtubeUrl);
      const format = ytdl.chooseFormat(info.formats, { quality: 'highestaudio' });
      if (!format || !format.url) return reject(new Error('No audio format found'));

      const ytStream = ytdl.downloadFromInfo(info, { quality: 'highestaudio', filter: 'audioonly' });

      // spawn ffmpeg to transcode to mp3 16k mono, trim to maxDurationSec
      const args = [
        '-hide_banner', '-loglevel', 'error',
        '-i', 'pipe:0',
        '-f', 'mp3',
        '-acodec', 'libmp3lame',
        '-ac', '1',
        '-ar', '16000',
        '-t', String(maxDurationSec),
        'pipe:1'
      ];

      const ff = cp.spawn(ffmpegPath, args, { stdio: ['pipe', 'pipe', 'pipe'] });

      ff.on('error', (e) => reject(e));
      ff.stderr.on('data', (d) => {
        const s = d.toString();
        if (onProgress) onProgress({ raw: s });
      });

      // pipe ytdl into ffmpeg
      ytStream.pipe(ff.stdin);

      // return ff.stdout as the resulting audio stream
      resolve(ff.stdout);
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { streamAudioFromYouTube };
