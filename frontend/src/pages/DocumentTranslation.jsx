import { useState } from 'react'
import { languages } from '../data/options'
import { translateDocument } from '../lib/api'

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
    <div className="page">
      <div className="page-header">
        <h1>Document Translation</h1>
        <p>Translate PDFs, slides, and documents with layout preservation.</p>
      </div>
      <div className="grid-two">
        <section className="card">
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
        </section>
        <section className="card output-card">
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
        </section>
      </div>
    </div>
  )
}
