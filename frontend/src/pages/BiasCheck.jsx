import { useMemo, useState } from 'react'
import { analyzeBias } from '../lib/api'
import Particles from '../components/ui/Particles'
import SpotlightCard from '../components/ui/SpotlightCard'

function HighlightedText({ text, highlights }) {
  if (!text) return null
  if (!highlights?.length) return <div style={{ whiteSpace: 'pre-wrap' }}>{text}</div>

  const spans = [...highlights]
    .filter((h) => Number.isInteger(h.start) && Number.isInteger(h.end) && h.end > h.start)
    .sort((a, b) => a.start - b.start)

  const parts = []
  let cursor = 0
  spans.forEach((span, index) => {
    if (span.start > cursor) {
      parts.push(
        <span key={`plain-${index}-${cursor}`}>{text.slice(cursor, span.start)}</span>
      )
    }
    parts.push(
      <mark key={`mark-${index}-${span.start}`} title={span.type} style={{ background: '#f6d365', color: '#111827', borderRadius: 4, padding: '0 2px' }}>
        {text.slice(span.start, span.end)}
      </mark>
    )
    cursor = Math.max(cursor, span.end)
  })
  if (cursor < text.length) {
    parts.push(<span key="plain-tail">{text.slice(cursor)}</span>)
  }

  return <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{parts}</div>
}

export default function BiasCheck() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter text to analyze.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await analyzeBias({ text })
      setResult(response)
    } catch (apiError) {
      const detail = apiError?.response?.data?.detail || apiError?.message || 'Unable to reach the API.'
      setError(typeof detail === 'string' ? detail : JSON.stringify(detail))
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const biasTypesLabel = useMemo(() => {
    if (!result?.bias_types?.length) return 'None'
    return result.bias_types.map((item) => `${item.type} (${item.count})`).join(', ')
  }, [result])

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
          <h1>Bias Check</h1>
          <p>Detect bias, toxicity, and cultural sensitivity issues.</p>
        </div>
        <div className="grid-two">
          <SpotlightCard className="card">
            <label className="field">
              <span>Input text</span>
              <textarea
                rows={8}
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Paste content to analyze..."
              />
            </label>
            <button className="primary" onClick={handleAnalyze} disabled={loading}>
              {loading ? 'Analyzing...' : 'Run bias check'}
            </button>
            {error && <p style={{ color: '#ef4444', marginTop: 10 }}>{error}</p>}
          </SpotlightCard>
          <SpotlightCard className="card output-card">
            <div className="output-header">
              <h3>Safety summary</h3>
              <span>Score breakdown</span>
            </div>
            <div className="output-pane">
              <p>{result?.summary || 'Analysis results will appear here.'}</p>
              <div className="row">
                <div className="metric">
                  <span>Toxicity</span>
                  <strong>{result ? `${Math.round((result.toxicity || 0) * 100)}%` : '--'}</strong>
                </div>
                <div className="metric">
                  <span>Bias</span>
                  <strong>{result ? `${Math.round((result.bias || 0) * 100)}%` : '--'}</strong>
                </div>
                <div className="metric">
                  <span>Confidence</span>
                  <strong>{result ? `${Math.round((result.confidence || 0) * 100)}%` : '--'}</strong>
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <strong>Bias types:</strong> {biasTypesLabel}
              </div>

              <div style={{ marginTop: 14 }}>
                <strong>Highlighted text</strong>
                <HighlightedText text={text} highlights={result?.flagged_items || []} />
              </div>

              <div style={{ marginTop: 14 }}>
                <strong>Flagged phrases</strong>
                <ul>
                  {(result?.flagged_items?.length ? result.flagged_items : [{ phrase: 'No explicit phrase flags', type: 'none', suggestion: 'No action needed.' }]).map((item, idx) => (
                    <li key={`${item.phrase}-${idx}`}>
                      [{item.type}] "{item.phrase}" - {item.suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: 14 }}>
                <strong>Suggestions</strong>
                <ul>
                  {(result?.suggestions?.length ? result.suggestions : ['No suggestions needed']).map((s, idx) => (
                    <li key={`${s}-${idx}`}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  )
}
