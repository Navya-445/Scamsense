
import { Request, Response } from 'express'
import { predictMessage } from '../services/mlService'

export const scanMessage = async (req: Request, res: Response) => {
  const { message } = req.body

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid message to scan'
    })
  }

  try {
    // Python ML prediction
    const mlPrediction = await predictMessage(message.trim())

    return res.status(200).json({
      success: true,
      originalMessage: message.trim(),
      mlPrediction
    })

  } catch (error) {
    console.error('ML service error:', error)

    return res.status(503).json({
      success: false,
      message: 'ML service is unavailable. Please try again later.'
    })
  }
}
