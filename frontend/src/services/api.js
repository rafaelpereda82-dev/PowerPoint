import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 60000
})

export async function generatePresentation(data) {
  const response = await api.post('/api/presentations/generate', {
    topic: data.topic,
    slides_count: data.slides_count,
    tone: data.tone,
    theme: data.theme
  })
  return response.data
}

export async function exportPresentation(presentationData) {
  const response = await api.post('/api/presentations/export', presentationData, {
    responseType: 'blob'
  })
  return response.data
}

export async function checkHealth() {
  const response = await api.get('/health')
  return response.data
}
