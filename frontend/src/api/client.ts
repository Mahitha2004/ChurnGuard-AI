import type { PredictRequest, PredictResponse, ModelStats, BatchRow } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function fetchModelStats(): Promise<ModelStats> {
  const response = await fetch(`${API_BASE_URL}/api/model-stats`)
  if (!response.ok) {
    throw new Error('Failed to fetch model stats')
  }
  return response.json()
}

export async function predictSingle(data: PredictRequest): Promise<PredictResponse> {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Failed to predict')
  }
  return response.json()
}

export async function predictBatch(file: File): Promise<BatchRow[]> {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await fetch(`${API_BASE_URL}/api/predict-batch`, {
    method: 'POST',
    body: formData,
  })
  
  if (!response.ok) {
    throw new Error('Failed to predict batch')
  }
  return response.json()
}
