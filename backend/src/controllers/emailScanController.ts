
import { Request, Response } from 'express'
import { predictEmail } from '../services/mlService'

export const scanEmail = async (req: Request, res: Response) => {
  const { sender, subject, body } = req.body

  if (
    !sender || typeof sender !== 'string' ||
    !subject || typeof subject !== 'string' ||
    !body || typeof body !== 'string' ||
    !sender.trim() || !subject.trim() || !body.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please provide sender, subject and email body'
    })
  }

  try {
    const mlPrediction = await predictEmail({
      sender: sender.trim(),
      subject: subject.trim(),
      body: body.trim()
    })

    return res.status(200).json({
      success: true,
      email: {
        sender: sender.trim(),
        subject: subject.trim(),
        body: body.trim()
      },
      mlPrediction
    })
  } catch (error) {
    console.error('Email ML service error:', error)

    return res.status(503).json({
      success: false,
      message: 'Email ML service is unavailable. Please try again later.'
    })
  }
}
