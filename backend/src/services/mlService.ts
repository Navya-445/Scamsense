import axios from 'axios'

const ML_API_URL = 'http://localhost:8000/predict'

export const predictMessage = async (message: string) => {
  const response = await axios.post(ML_API_URL, {
    message
  })

  return response.data
}

interface EmailData {
  sender: string
  subject: string
  body: string
}

export const predictEmail = async (email: EmailData) => {
  const response = await axios.post(
    'http://localhost:8000/predict-email',
    email
  )

  return response.data
}
export const analyzeScam = async (
  content: string,
  scanType: "SMS message" | "Email"
) => {
  const response = await axios.post(
    "http://localhost:8000/analyze-scam",
    {
      content,
      scan_type: scanType
    }
  );

  return response.data;
};