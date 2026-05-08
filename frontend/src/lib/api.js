import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

export async function translateText(payload) {
  const { data } = await api.post('/translate/text', payload)
  return data
}

export async function analyzeBias(payload) {
  const { data } = await api.post('/analyze/bias', payload)
  return data
}

export async function localizeCurrency(payload) {
  const { data } = await api.post('/localize/currency', payload)
  return data
}

export async function localizeDate(payload) {
  const { data } = await api.post('/localize/date', payload)
  return data
}

export async function translateDocument(formData) {
  // IMPORTANT: do NOT set the Content-Type header manually for multipart/form-data
  // The browser will add the correct boundary. Allow caller to pass axios config (e.g. onUploadProgress).
  const config = arguments[1] || {}
  const { data } = await api.post('/translate/document', formData, config)
  return data
}

export async function generateCaptions(youtubeUrl, format = 'json') {
  const { data } = await api.post('/caption/generate', {
    youtube_url: youtubeUrl,
    format: format,
  })
  return data
}

export async function getCaptionFormats() {
  const { data } = await api.get('/caption/formats')
  return data
}
