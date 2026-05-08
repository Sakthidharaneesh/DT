import { useState, useRef } from 'react'
import { languages } from '../data/options'
import Particles from '../components/ui/Particles'
import SpotlightCard from '../components/ui/SpotlightCard'

const SUPPORTED_VOICES = [
  { id: 'meera', label: 'Meera (Female)' },
  { id: 'pavithra', label: 'Pavithra (Female)' },
  { id: 'maitreyi', label: 'Maitreyi (Female)' },
  { id: 'anushka', label: 'Anushka (Female)' },
  { id: 'diya', label: 'Diya (Female)' },
  { id: 'arvind', label: 'Arvind (Male)' },
]

export default function AudioTranslation() {
  const [file, setFile] = useState(null)
  const [targetLang, setTargetLang] = useState('Hindi')
  const [tone, setTone] = useState('Professional')
  const [voice, setVoice] = useState('meera')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const mediaRecorderRef = useRef(null)
  const recordedChunksRef = useRef([])

  const handleUpload = async () => {
    if (!file) return alert('Please upload or record an audio file')
    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('target_lang', targetLang)
    formData.append('tone', tone)
    formData.append('voice', voice)

    try {
      const resp = await fetch('http://localhost:8000/translate/audio', {
        method: 'POST',
        body: formData,
      })
      const data = await resp.json()
      setResult(data)
    } catch (err) {
      console.error(err)
      alert('Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const startRecording = async () => {
    recordedChunksRef.current = []
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.addEventListener('dataavailable', (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data)
      })

      mediaRecorder.addEventListener('stop', () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' })
        const audioFile = new File([blob], 'recording.webm', { type: blob.type })
        setFile(audioFile)
      })

      mediaRecorder.start()
    } catch (err) {
      console.error('Recording error', err)
      alert('Could not start recording: please allow microphone access')
    }
  }

  const stopRecording = () => {
    const mediaRecorder = mediaRecorderRef.current
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop()
      // stop all tracks
      mediaRecorder.stream?.getTracks().forEach((t) => t.stop())
    }
  }

  return (
    <div className="page" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
        <Particles 
          particleCount={250}
          particleSpread={12}
          speed={0.15}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="page-header">
          <h1>Audio Translation</h1>
          <p>Upload speech or record live, then generate localized voice tracks.</p>
        </div>
        <div className="grid-two">
          <SpotlightCard className="card">
            <div
              className="upload-box"
              onClick={() => document.getElementById('audio-input').click()}
            >
              {file ? file.name : 'Drop audio files here or click to upload / record'}
              <input
                id="audio-input"
                type="file"
                hidden
                accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>

            <div className="row">
              <label className="field compact">
                <span>Target language</span>
                <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </label>

              <label className="field compact">
                <span>Tone</span>
                <select value={tone} onChange={(e) => setTone(e.target.value)}>
                  <option>Professional</option>
                  <option>Casual</option>
                  <option>Excited</option>
                  <option>Serious</option>
                </select>
              </label>
            </div>

            <div className="row" style={{ marginTop: 8 }}>
              <label className="field compact">
                <span>Voice</span>
                <select value={voice} onChange={(e) => setVoice(e.target.value)}>
                  {SUPPORTED_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>{v.label}</option>
                  ))}
                </select>
              </label>

              <div className="field compact">
                <span>Record</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="secondary" onClick={startRecording}>Start</button>
                  <button className="secondary" onClick={stopRecording}>Stop</button>
                </div>
              </div>
            </div>

            <button
              className="primary"
              onClick={handleUpload}
              disabled={loading}
              style={{ marginTop: 12 }}
            >
              {loading ? 'Processing...' : 'Translate audio'}
            </button>
          </SpotlightCard>

          <SpotlightCard className="card output-card">
            <div className="output-header">
              <h3>Localized voice output</h3>
              {result?.audio_url && (
                <a href={result.audio_url} target="_blank" rel="noreferrer">
                  Download Audio
                </a>
              )}
            </div>

            <div className="output-pane">
              {result ? (
                <div className="result-content">
                  <p><strong>Transcript:</strong> {result.transcript}</p>
                  <p><strong>Translated ({tone}):</strong> {result.localized_text}</p>
                  {result.audio_url && (
                    <audio controls src={result.audio_url} className="w-full mt-4" />
                  )}
                </div>
              ) : 'Processed audio and transcript will appear here.'}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  )
}
