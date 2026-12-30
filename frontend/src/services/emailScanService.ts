
import axios from 'axios'

interface EmailData {
  sender: string
  subject: string
  body: string
}

export interface EmailMLResult {
  sender: string
  subject: string
  prediction: string
  confidence: number
  spam_probability: number
  ham_probability: number
}

interface EmailScanResponse {
  success: boolean
  email: EmailData
  mlPrediction: EmailMLResult
}

export const scanEmail = async (
  email: EmailData
): Promise<EmailScanResponse> => {
  const response = await axios.post(
    'http://localhost:5000/api/scan/email',
    email
  )

  return response.data
}
