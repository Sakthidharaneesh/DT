import { useState, useRef } from 'react'
import { generateCaptions } from '../lib/api'
import Particles from '../components/ui/Particles'
import SpotlightCard from '../components/ui/SpotlightCard'

export default function VideoCaptioning() {
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [format, setFormat] = useState('json')
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [captions, setCaptions] = useState(null)
  const [error, setError] = useState(null)
  const [segments, setSegments] = useState([])
  const inputRef = useRef(null)

  const validateYoutubeUrl = (url) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/
    return youtubeRegex.test(url)
  }

  const handleGenerateCaptions = async () => {
    // Reset state
    setError(null)
    setCaptions(null)
    setSegments([])
    setProgress(0)

    // Validate URL
    if (!youtubeUrl.trim()) {
      setError('Please enter a YouTube URL')
      return
    }

    if (!validateYoutubeUrl(youtubeUrl)) {
      setError('Invalid YouTube URL. Please check and try again.')
      return
    }

    setLoading(true)
    
    try {
      // Simulate progress updates
      setProgress(10)
      
      const response = await generateCaptions(youtubeUrl, format)
      
      if (response.status === 'error') {
        setError(response.error || response.message)
        setProgress(0)
        return
      }

      setProgress(50)
      
      if (response.data) {
        const captionData = response.data.captions
        if (format === 'json' && typeof captionData === 'object') {
          setCaptions(JSON.stringify(captionData, null, 2))
          setSegments(response.data.segments || [])
        } else {
          setCaptions(captionData)
          setSegments(response.data.segments || [])
        }
      }

      setProgress(100)
      setTimeout(() => setProgress(0), 1000)
    } catch (err) {
      setError(`Error: ${err.response?.data?.error || err.message}`)
      setProgress(0)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadSrt = () => {
    if (!captions || format !== 'json') {
      alert('Please generate captions in JSON format first to convert to SRT')
      return
    }

    // Convert segments to SRT format
    let srtContent = ''
    const parsedCaptions = JSON.parse(captions)
    const segsToConvert = parsedCaptions.segments || segments

    segsToConvert.forEach((segment, index) => {
      const start = formatTime(segment.start)
      const end = formatTime(segment.end)
      srtContent += `${index + 1}\n${start} --> ${end}\n${segment.text}\n\n`
    })

    downloadFile(srtContent, 'captions.srt', 'text/plain')
  }

  const handleDownloadJson = () => {
    if (!captions) {
      alert('Please generate captions first')
      return
    }

    const content = format === 'json' ? captions : convertToJson()
    downloadFile(content, 'captions.json', 'application/json')
  }

  const handleDownloadTranscript = () => {
    if (!segments || segments.length === 0) {
      alert('Please generate captions first')
      return
    }

    const transcript = segments.map(s => s.text).join(' ')
    downloadFile(transcript, 'transcript.txt', 'text/plain')
  }

  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    const millis = Math.round((seconds % 1) * 1000)
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(millis).padStart(3, '0')}`
  }

  const convertToJson = () => {
    if (!segments || segments.length === 0) return '{}'
    return JSON.stringify({ segments }, null, 2)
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
          <h1>Video Captioning</h1>
          <p>Generate captions from YouTube videos using AI-powered transcription</p>
        </div>

        <div className="grid-two">
          <SpotlightCard className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="field">
              <label>YouTube URL</label>
              <input
                ref={inputRef}
                type="text"
                placeholder="https://www.youtube.com/watch?v=..."
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                disabled={loading}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !loading) {
                    handleGenerateCaptions()
                  }
                }}
              />
            </div>

            <div className="field">
              <label>Output Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                disabled={loading}
              >
                <option value="json">JSON (Detailed)</option>
                <option value="srt">SRT (Subtitle Format)</option>
              </select>
            </div>

            {error && (
              <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', fontSize: '13px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                {error}
              </div>
            )}

            <button
              onClick={handleGenerateCaptions}
              disabled={loading}
              className="primary"
              style={{ width: '100%', marginTop: '8px' }}
            >
              {loading ? 'Generating Captions...' : 'Generate Captions'}
            </button>

            {loading && (
              <div style={{ marginTop: '12px' }}>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: '#2dd4bf', transition: 'width 0.3s' }}></div>
                </div>
                <p style={{ margin: '8px 0 0', fontSize: '12px', color: '#9aa6c1' }}>
                  {progress === 10 ? 'Downloading audio...' : progress === 50 ? 'Transcribing...' : 'Processing...'}
                </p>
              </div>
            )}
          </SpotlightCard>

          <SpotlightCard className="card output-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="output-header">
              <h3 style={{ margin: 0, fontSize: '18px' }}>Caption Preview</h3>
            </div>
            
            <div className="output-pane" style={{ flex: 1, overflowY: 'auto', maxHeight: '300px', whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'monospace', fontSize: '13px' }}>
              {captions ? (
                format === 'json' 
                  ? captions 
                  : captions.split('\n').slice(0, 20).join('\n') + (captions.split('\n').length > 20 ? '\n...' : '')
              ) : (
                'Captions will appear here once generated'
              )}
            </div>
            
            <div className="row" style={{ marginTop: 'auto' }}>
              <button
                onClick={handleDownloadSrt}
                disabled={!captions}
                className="secondary"
                style={{ flex: 1 }}
              >
                Download .srt
              </button>
              <button
                onClick={handleDownloadJson}
                disabled={!captions}
                className="secondary"
                style={{ flex: 1 }}
              >
                Download .json
              </button>
              <button
                onClick={handleDownloadTranscript}
                disabled={!captions}
                className="secondary"
                style={{ flex: 1 }}
              >
                Download Transcript
              </button>
            </div>

            {segments.length > 0 && (
              <div style={{ fontSize: '12px', color: '#9aa6c1', display: 'flex', gap: '16px', marginTop: '8px' }}>
                <span>📊 Generated {segments.length} caption segments</span>
                <span>⏱️ Duration: {segments[segments.length - 1]?.end.toFixed(1)}s</span>
              </div>
            )}
          </SpotlightCard>
        </div>
      </div>
    </div>
  )
}
