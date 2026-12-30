
import axios from 'axios'

interface MLResult {
  prediction: string
  confidence: number
  spam_probability: number
  ham_probability: number
  important_words: string[]
}

export interface CombinedResult {
  success: boolean
  originalMessage: string
  mlPrediction: MLResult
}

const API_URL = 'http://localhost:5000/api/scan'

export const scanMessage = async (
  message: string
): Promise<CombinedResult> => {
  const response = await axios.post(`${API_URL}/message`, {
    message
  })

  console.log('Full backend response:', response.data)

  return response.data
}
