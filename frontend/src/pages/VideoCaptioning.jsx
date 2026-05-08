import { useState, useRef } from 'react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/ui/button'
import Select from '../components/ui/select'
import Progress from '../components/ui/progress'
import { generateCaptions } from '../lib/api'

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
    <div className="space-y-8">
      <SectionHeader
        title="Video Captioning"
        subtitle="Generate captions from YouTube videos using AI-powered transcription"
      />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-900 dark:text-ink-100 mb-2">
              YouTube URL
            </label>
            <input
              ref={inputRef}
              type="text"
              placeholder="https://www.youtube.com/watch?v=..."
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-ink-200/70 bg-white/80 text-ink-900 placeholder-ink-400 dark:border-ink-700/70 dark:bg-ink-900/70 dark:text-ink-100 dark:placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-accent-500"
              disabled={loading}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !loading) {
                  handleGenerateCaptions()
                }
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-900 dark:text-ink-100 mb-2">
              Output Format
            </label>
            <Select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              disabled={loading}
            >
              <option value="json">JSON (Detailed)</option>
              <option value="srt">SRT (Subtitle Format)</option>
            </Select>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}

          <Button
            onClick={handleGenerateCaptions}
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Generating Captions...' : 'Generate Captions'}
          </Button>

          {loading && (
            <div className="space-y-2">
              <Progress value={progress} />
              <p className="text-xs text-ink-600 dark:text-ink-400">
                {progress === 10 ? 'Downloading audio...' : progress === 50 ? 'Transcribing...' : 'Processing...'}
              </p>
            </div>
          )}
        </div>

        <div className="glass-panel space-y-4">
          <h3 className="text-lg font-semibold text-ink-900 dark:text-ink-100">
            Caption Preview
          </h3>
          {captions ? (
            <div className="rounded-2xl border border-ink-200/70 bg-white/80 p-4 text-sm text-ink-700 dark:border-ink-700/70 dark:bg-ink-900/70 dark:text-ink-200 max-h-64 overflow-y-auto font-mono whitespace-pre-wrap break-words">
              {format === 'json' 
                ? captions 
                : captions.split('\n').slice(0, 20).join('\n') + (captions.split('\n').length > 20 ? '\n...' : '')
              }
            </div>
          ) : (
            <div className="rounded-2xl border border-ink-200/70 bg-white/80 p-4 text-sm text-ink-500 dark:border-ink-700/70 dark:bg-ink-900/70 dark:text-ink-400">
              Captions will appear here once generated
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            <Button
              onClick={handleDownloadSrt}
              disabled={!captions}
              variant="ghost"
              className="w-full"
            >
              Download .srt
            </Button>
            <Button
              onClick={handleDownloadJson}
              disabled={!captions}
              variant="soft"
              className="w-full"
            >
              Download .json
            </Button>
            <Button
              onClick={handleDownloadTranscript}
              disabled={!captions}
              variant="soft"
              className="w-full"
            >
              Download Transcript
            </Button>
          </div>

          {segments.length > 0 && (
            <div className="text-xs text-ink-600 dark:text-ink-400">
              <p>📊 Generated {segments.length} caption segments</p>
              <p>⏱️ Duration: {segments[segments.length - 1]?.end.toFixed(1)}s</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
