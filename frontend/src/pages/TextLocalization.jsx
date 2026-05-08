import { useState } from 'react'
import { analyzeBias, translateText } from '../lib/api'
import { languages } from '../data/options'
import Particles from '../components/ui/Particles'
import SpotlightCard from '../components/ui/SpotlightCard'

export default function TextLocalization() {
  const [text, setText] = useState('')
  const [sourceLang, setSourceLang] = useState('Auto detect')
  const [targetLang, setTargetLang] = useState('Hindi')
  const [tone, setTone] = useState('Formal')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLocalize = async () => {
    setLoading(true)
    try {
      const payload = {
        text,
        target_lang: targetLang,
        tone,
      }
      // Send null for source_lang to indicate auto-detection on the server
      if (sourceLang && sourceLang.toLowerCase() !== 'auto detect') {
        payload.source_lang = sourceLang
      } else {
        payload.source_lang = null
      }

      const response = await translateText(payload)
      setResult(response.localized_text || '')
    } catch (error) {
      setResult('Unable to reach the API. Start the backend first.')
    } finally {
      setLoading(false)
    }
  }

  const handleBias = async () => {
    setLoading(true)
    try {
      await analyzeBias({ text })
    } finally {
      setLoading(false)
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
          <h1>Text Localization</h1>
          <p>Transform your content across Indian languages with tone control.</p>
        </div>
        <div className="grid-two">
          <SpotlightCard className="card">
            <label className="field">
              <span>Input text</span>
              <textarea
                rows={7}
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Enter text to localize..."
              />
            </label>
            <div className="row">
              <label className="field compact">
                <span>Source language</span>
                <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)}>
                  <option>Auto detect</option>
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </label>
              <label className="field compact">
                <span>Target language</span>
                <select value={targetLang} onChange={(event) => setTargetLang(event.target.value)}>
                  {languages.filter(l => l !== 'Auto detect').map(lang => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="tone-grid">
              {['Formal', 'Informal', 'Professional', 'Marketing', 'Academic'].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={tone === item ? 'chip active' : 'chip'}
                  onClick={() => setTone(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="row">
              <button className="primary" onClick={handleLocalize} disabled={loading}>
                {loading ? 'Localizing...' : 'Localize content'}
              </button>
              <button className="secondary" onClick={handleBias} disabled={loading}>
                Bias check
              </button>
            </div>
          </SpotlightCard>
          <SpotlightCard className="card output-card">
            <div className="output-header">
              <h3>Results</h3>
              <span>Results will appear here</span>
            </div>
            <div className="output-pane">
              {result || 'Enter text and configure settings to generate localized output.'}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  )
}
