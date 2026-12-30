
interface RiskInterpretation {
  title: string
  description: string
  recommendations: string[]
}

export const getRiskInterpretation = (
  message: string,
  prediction: string
): RiskInterpretation => {

  // HAM prediction
  if (prediction !== 'spam') {
    return {
      title: 'Likely Legitimate Message',
      description:
        'The ML model classified this message as legitimate. However, automated classification cannot guarantee that a message is safe.',
      recommendations: [
        'Verify the sender if the message is unexpected.',
        'Be cautious with unknown links and attachments.',
        'Never share OTPs or passwords.'
      ]
    }
  }

  const text = message.toLowerCase()

  const detectedRisks: string[] = []
  const recommendations: string[] = []

  // Banking and sensitive information
  if (/\b(otp|password|pin|bank|account|cvv)\b/.test(text)) {
    detectedRisks.push(
      'The message contains banking or sensitive information-related terms.'
    )

    recommendations.push(
      'Never share your OTP, password, PIN or banking details.'
    )
  }

  // Prize and reward patterns
  if (/\b(prize|winner|won|reward|lottery|free gift)\b/.test(text)) {
    detectedRisks.push(
      'The message uses prize, lottery or reward-related language.'
    )

    recommendations.push(
      'Be cautious of unexpected prize or reward claims.'
    )
  }

  // Urgency and pressure
  if (/\b(urgent|immediately|hurry|blocked|limited time|act now)\b/.test(text)) {
    detectedRisks.push(
      'The message uses urgency or pressure to encourage quick action.'
    )

    recommendations.push(
      'Do not rush. Verify the request through an official channel.'
    )
  }

  // Payment-related patterns
  if (/\b(payment|transfer|money|refund|upi|transaction)\b/.test(text)) {
    detectedRisks.push(
      'The message contains payment or money-related language.'
    )

    recommendations.push(
      'Verify payment requests before transferring money.'
    )
  }

  // Link and verification patterns
  if (/\b(click|link|verify|http|https|bit\.ly)\b/.test(text)) {
    detectedRisks.push(
      'The message asks you to click a link or verify information.'
    )

    recommendations.push(
      'Avoid clicking untrusted links or entering personal information.'
    )
  }

  // Fallback when no specific pattern matches
  if (detectedRisks.length === 0) {
    detectedRisks.push(
      'The ML model classified this message as spam, but no specific risk pattern was identified by the keyword checks.'
    )

    recommendations.push(
      'Avoid responding until you can verify the sender and message.'
    )
  }

  return {
    title: 'Potentially Suspicious Message',
    description: detectedRisks.join(' '),
    recommendations
  }
}
