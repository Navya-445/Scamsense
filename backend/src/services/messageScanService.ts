export const analyzeMessage = (message: string) => {
  const suspiciousWords = [
    'urgent',
    'blocked',
    'verify',
    'password',
    'otp',
    'click',
    'prize',
    'bank'
  ]

  const detectedWords = suspiciousWords.filter((word) =>
    message.toLowerCase().includes(word)
  )

  return {
    riskScore: Math.min(detectedWords.length * 15, 100),

    riskLevel:
      detectedWords.length >= 4
        ? 'High'
        : detectedWords.length >= 2
        ? 'Medium'
        : 'Low',

    detectedWords
  }
}

