import { useState } from 'react'
import { languages } from '../data/options'
import { translateDocument } from '../lib/api'
import Particles from '../components/ui/Particles'
import SpotlightCard from '../components/ui/SpotlightCard'

export default function DocumentTranslation() {
  const [file, setFile] = useState(null)
  const [targetLang, setTargetLang] = useState('English')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(null)

  const handleTranslate = async () => {
    if (!file) return alert('Please upload a document file')
    // Basic client-side validation
    const allowed = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain']
    const maxBytes = 25 * 1024 * 1024 // 25 MB
    if (file.size > maxBytes) return alert('File too large. Max 25 MB.')
    if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|docx|pptx|txt)$/i)) {
      return alert('Unsupported file type. Allowed: PDF, DOCX, PPTX, TXT')
    }

    setLoading(true)
    setUploadProgress(0)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('target_lang', targetLang)

    try {
      const data = await translateDocument(formData, {
        onUploadProgress: (ev) => {
          if (ev.total) {
            setUploadProgress(Math.round((ev.loaded / ev.total) * 100))
          }
        },
      })
      setResult(data)
    } catch (err) {
      console.error(err)
      alert('Document translation failed. See console for details.')
    } finally {
      setLoading(false)
      setUploadProgress(null)
    }
  }



  const downloadLocalized = () => {
    if (!result?.localized_text) return
    const blob = new Blob([result.localized_text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'localized.txt'
    a.click()
    URL.revokeObjectURL(url)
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
          <h1>Document Translation</h1>
          <p>Translate PDFs, slides, and documents with layout preservation.</p>
        </div>
        <div className="grid-two">
          <SpotlightCard className="card">
            <div
              className="upload-box"
              onClick={() => document.getElementById('doc-input').click()}
            >
              {file ? file.name : 'Drop documents here or click to upload'}
              <input
                id="doc-input"
                type="file"
                hidden
                accept=".pdf,.docx,.pptx,.txt"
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
            </div>
            <button className="primary" onClick={handleTranslate} disabled={loading}>
              {loading ? 'Translating...' : 'Translate document'}
            </button>
          </SpotlightCard>
          <SpotlightCard className="card output-card">
            <div className="output-header">
              <h3>Document output</h3>
              {result?.localized_text && (
                <button className="text-link" onClick={downloadLocalized}>
                  Download localized file
                </button>
              )}
            </div>
            <div className="output-pane">
              {result ? (
                <div>
                  <h4>Extracted text</h4>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{result.extracted_text}</div>
                  <h4 style={{ marginTop: 12 }}>Localized output</h4>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{result.localized_text}</div>
                </div>
              ) : (
                'Translated document preview will appear here.'
              )}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  )
}
