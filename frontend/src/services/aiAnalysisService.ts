import axios from 'axios'

interface AIAnalysisResponse {
  success: boolean
  scanType: string
  aiAnalysis: string
}

export const analyzeScam = async (
  content: string,
  scanType: 'SMS message' | 'Email'
): Promise<AIAnalysisResponse> => {

  const response = await axios.post(
    'http://localhost:5000/api/scan/analyze',
    {
      content,
      scanType
    }
  )

  return response.data
}