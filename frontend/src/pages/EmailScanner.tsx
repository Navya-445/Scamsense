
import { useState } from 'react'
import {
  Mail,
  ShieldCheck,
  BrainCircuit,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  LoaderCircle,
  RotateCcw,
  ScanSearch,
  Info
} from 'lucide-react'

import {
  scanEmail,
  type EmailMLResult
} from '../services/emailScanService'

import { analyzeScam } from '../services/aiAnalysisService'

function EmailScanner() {
  const [sender, setSender] = useState('')
  const [subject, setSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')

  const [result, setResult] = useState<EmailMLResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [aiAnalysis, setAiAnalysis] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  const handleScan = async () => {
    if (!sender.trim() || !subject.trim() || !emailBody.trim()) {
      setError('Please fill in all email fields.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setResult(null)
      setAiAnalysis('')
      setAiError('')

      // Step 1: ML prediction
      const data = await scanEmail({
        sender: sender.trim(),
        subject: subject.trim(),
        body: emailBody.trim()
      })

      setResult(data.mlPrediction)

      // Step 2: Gemini AI analysis
      setAiLoading(true)

      try {
        const emailContent = `
Sender: ${sender.trim()}
Subject: ${subject.trim()}
Email Content: ${emailBody.trim()}
`

        const aiResult = await analyzeScam(emailContent, 'Email')
        setAiAnalysis(aiResult.aiAnalysis)

      } catch (aiErr) {
        console.error('Gemini Email Analysis Error:', aiErr)
        setAiError(
          'AI analysis is temporarily unavailable. Your ML prediction is still available.'
        )
      } finally {
        setAiLoading(false)
      }

    } catch (err) {
      console.error('Email scan error:', err)
      setError(
        'Unable to scan email. Please check whether your backend and ML service are running.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setSender('')
    setSubject('')
    setEmailBody('')
    setResult(null)
    setError('')
    setAiAnalysis('')
    setAiError('')
  }

  const spamProbability = result?.spam_probability ?? 0
  const hamProbability = result?.ham_probability ?? 0

  const isSpam = result !== null && spamProbability >= 60

  const isUncertain =
    result !== null &&
    spamProbability > 40 &&
    spamProbability < 60

  const isLikelyLegitimate =
    result !== null && spamProbability <= 40

  const samples = [
    {
      label: 'Bank phishing',
      sender: 'security@bank-account-verify.example',
      subject: 'URGENT: Your account is suspended',
      body: 'Dear Customer, Your bank account has been temporarily suspended due to unusual activity. Verify your account immediately by submitting your OTP and banking credentials to avoid permanent suspension.'
    },
    {
      label: 'Prize notification',
      sender: 'rewards@winner-notification.example',
      subject: 'Congratulations! You won a prize',
      body: 'Congratulations! You have been selected as our lucky winner. Claim your cash reward immediately. Submit your personal information and bank details to receive your prize.'
    },
    {
      label: 'Normal email',
      sender: 'team@company.example',
      subject: 'Project meeting update',
      body: 'Hello Team, Our project meeting is scheduled for tomorrow at 10 AM. Please review the latest development updates before joining. Thank you.'
    }
  ]

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <section>
        <div className="flex items-center gap-2 text-cyan-400">
          <Mail size={18} />
          <span className="text-xs font-semibold tracking-[2px]">
            EMAIL THREAT DETECTION
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Email Scanner
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Analyse email senders, subjects and content to identify
          potential spam and phishing attempts using ML and Gemini AI.
        </p>
      </section>

      {/* Technology indicators */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
          <BrainCircuit size={22} className="text-blue-400" />
          <div>
            <p className="text-sm font-semibold text-white">
              ML Classification
            </p>
            <p className="mt-1 text-xs text-slate-400">
              TF-IDF + Logistic Regression
            </p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
            READY
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
          <Sparkles size={22} className="text-cyan-400" />
          <div>
            <p className="text-sm font-semibold text-white">
              Gemini AI
            </p>
            <p className="mt-1 text-xs text-slate-400">
              AI-powered email analysis
            </p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
            ENABLED
          </span>
        </div>

      </section>

      {/* Email input */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-7">

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-500/10 p-2.5">
            <ScanSearch size={22} className="text-cyan-400" />
          </div>
          <div>
            <h2 className="font-semibold text-white">
              Analyse an Email
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Enter the email details below to begin detection.
            </p>
          </div>
        </div>

        {/* Sender */}
        <label className="mt-6 block text-sm font-medium text-slate-300">
          Sender Email Address
        </label>

        <input
          type="email"
          value={sender}
          onChange={(e) => {
            setSender(e.target.value)
            setError('')
          }}
          placeholder="example@domain.com"
          className="mt-2 w-full rounded-lg border border-slate-700 bg-[#080B12] p-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        {/* Subject */}
        <label className="mt-5 block text-sm font-medium text-slate-300">
          Email Subject
        </label>

        <input
          type="text"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value)
            setError('')
          }}
          placeholder="Enter the email subject"
          className="mt-2 w-full rounded-lg border border-slate-700 bg-[#080B12] p-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        {/* Email body */}
        <label className="mt-5 block text-sm font-medium text-slate-300">
          Email Content
        </label>

        <textarea
          value={emailBody}
          onChange={(e) => {
            setEmailBody(e.target.value)
            setError('')
          }}
          placeholder="Paste the complete email content here..."
          rows={8}
          className="mt-2 w-full resize-y rounded-lg border border-slate-700 bg-[#080B12] p-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <div className="mt-2 flex justify-end text-xs text-slate-500">
          {emailBody.length} characters
        </div>

        {/* Sample emails */}
        <div className="mt-5">
          <p className="mb-3 text-xs font-semibold tracking-wide text-slate-400">
            TRY SAMPLE EMAILS
          </p>

          <div className="flex flex-wrap gap-2">
            {samples.map((sample) => (
              <button
                key={sample.label}
                type="button"
                disabled={loading || aiLoading}
                onClick={() => {
                  setSender(sample.sender)
                  setSubject(sample.subject)
                  setEmailBody(sample.body)
                  setResult(null)
                  setError('')
                  setAiAnalysis('')
                  setAiError('')
                }}
                className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs text-slate-300 transition hover:border-blue-500/50 hover:text-cyan-400 disabled:opacity-50"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={handleScan}
            disabled={loading || aiLoading || !sender.trim() || !subject.trim() || !emailBody.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading || aiLoading ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <ShieldCheck size={18} />
            )}

            {loading
              ? 'Scanning Email...'
              : aiLoading
                ? 'Generating AI Analysis...'
                : 'Scan Email'}
          </button>

          <button
            onClick={handleReset}
            disabled={loading || aiLoading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
          >
            <RotateCcw size={16} />
            Clear
          </button>
        </div>

        {error && (
          <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

      </section>

      {/* Results */}
      {result && (
        <section className="space-y-5">

          <h2 className="text-lg font-semibold text-white">
            Email Scan Results
          </h2>

          {/* ML results */}
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/10 p-2.5">
                  <BrainCircuit size={22} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">
                    Machine Learning Detection
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Email classification results
                  </p>
                </div>
              </div>

              <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                isUncertain
                  ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                  : isSpam
                    ? 'border-red-500/30 bg-red-500/10 text-red-400'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              }`}>
                {isUncertain
                  ? 'UNCERTAIN'
                  : isSpam
                    ? 'POTENTIALLY SUSPICIOUS'
                    : 'LIKELY LEGITIMATE'}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-700 bg-[#080B12] p-4">
                <p className="text-xs text-slate-400">
                  Model Confidence
                </p>
                <p className="mt-2 text-2xl font-bold text-cyan-400">
                  {result.confidence}%
                </p>
              </div>

              <div className="rounded-lg border border-slate-700 bg-[#080B12] p-4">
                <p className="text-xs text-slate-400">
                  Spam Probability
                </p>
                <p className="mt-2 text-2xl font-bold text-red-400">
                  {result.spam_probability}%
                </p>
              </div>
            </div>

            {/* Probability bars */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">Spam Probability</span>
                  <span className="font-semibold text-red-400">
                    {spamProbability}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-red-500 transition-all duration-700"
                    style={{ width: `${spamProbability}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">
                    Legitimate Probability
                  </span>
                  <span className="font-semibold text-emerald-400">
                    {hamProbability}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                    style={{ width: `${hamProbability}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-slate-700 bg-[#080B12] p-4">
              <p className="text-sm leading-6 text-slate-400">
                {isUncertain
                  ? 'The model is not sufficiently decisive about this email. Review the sender and content carefully before taking action.'
                  : isSpam
                    ? 'The model identified this email as potentially suspicious. Verify the sender before responding or clicking links.'
                    : 'The model classified this email as likely legitimate. This does not guarantee that the email is safe.'}
              </p>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Classification generated using TF-IDF and Logistic Regression.
            </p>

          </div>

          {/* Gemini analysis */}
          <div className="rounded-xl border border-blue-500/20 bg-[#111827] p-5 sm:p-6">

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-cyan-500/10 p-2.5">
                <Sparkles size={22} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Gemini AI Analysis
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  AI-powered email scam explanation
                </p>
              </div>
            </div>

            {aiLoading && (
              <div className="mt-6 flex items-center gap-3 rounded-lg bg-blue-500/5 p-4">
                <LoaderCircle size={20} className="animate-spin text-cyan-400" />
                <p className="text-sm text-cyan-300">
                  Gemini is analysing your email...
                </p>
              </div>
            )}

            {aiError && (
              <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-400">
                {aiError}
              </div>
            )}

            {aiAnalysis && (
              <div className="mt-5 whitespace-pre-wrap rounded-lg border border-slate-700 bg-[#080B12] p-5 text-sm leading-7 text-slate-300">
                {aiAnalysis}
              </div>
            )}

            <div className="mt-5 flex items-start gap-2 border-t border-slate-800 pt-4">
              <Info size={15} className="mt-0.5 shrink-0 text-slate-500" />
              <p className="text-xs leading-5 text-slate-500">
                AI-generated analysis is informational and may not always be
                accurate. Verify suspicious emails through official channels.
              </p>
            </div>

          </div>

        </section>
      )}

    </div>
  )
}

export default EmailScanner
