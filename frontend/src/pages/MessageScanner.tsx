
import { useState } from 'react'
import {
  MessageSquare,
  ShieldCheck,
  ScanSearch,
  BrainCircuit,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  LoaderCircle,
  Send,
  Info,
  RotateCcw
} from 'lucide-react'

import { scanMessage, type CombinedResult } from '../services/scanService'
import { analyzeScam } from '../services/aiAnalysisService'
import { getRiskInterpretation } from '../utils/riskInterpretation'
import {
  // keep your existing imports
  FileText
} from 'lucide-react'

function MessageScanner() {
  const [message, setMessage] = useState('')
  const [result, setResult] = useState<CombinedResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [aiAnalysis, setAiAnalysis] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  const riskInterpretation = result
    ? getRiskInterpretation(
        result.originalMessage,
        result.mlPrediction.prediction
      )
    : null

  const handleScan = async () => {
    if (!message.trim()) {
      setError('Please enter a message to scan.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setResult(null)
      setAiAnalysis('')
      setAiError('')

      const data = await scanMessage(message.trim())
      setResult(data)

      setAiLoading(true)

      try {
        const aiResult = await analyzeScam(
          message.trim(),
          'SMS message'
        )
        setAiAnalysis(aiResult.aiAnalysis)
      } catch (aiErr) {
        console.error('Gemini Analysis Error:', aiErr)
        setAiError(
          'AI analysis is temporarily unavailable. Your ML prediction is still available.'
        )
      } finally {
        setAiLoading(false)
      }
    } catch (err) {
      console.error('Message Scan Error:', err)
      setError(
        'Unable to scan message. Please check your backend and ML service.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setMessage('')
    setResult(null)
    setError('')
    setAiAnalysis('')
    setAiError('')
    setAiLoading(false)
  }

  const spamProbability = result?.mlPrediction.spam_probability ?? 0
  const hamProbability = result?.mlPrediction.ham_probability ?? 0
  const isSpam = result?.mlPrediction.prediction.toLowerCase() === 'spam'

  const sampleMessages = [
    'URGENT! Your bank account is blocked. Verify your OTP immediately.',
    'Congratulations! You have won a prize. Click this link to claim it.',
    'Hi, are we still meeting for lunch tomorrow?'
  ]

  return (
    <div className="space-y-7">

      {/* Introduction */}
      <section>
        <div className="flex items-center gap-2 text-cyan-400">
          <MessageSquare size={18} />
          <span className="text-xs font-semibold tracking-[2px]">
            MESSAGE THREAT DETECTION
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Message Scanner
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Analyse SMS and WhatsApp messages using machine learning
          and Gemini AI to identify potential spam and scam indicators.
        </p>
      </section>

      {/* Technology indicators */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
          <BrainCircuit className="text-blue-400" size={22} />
          <div>
            <p className="text-sm font-semibold text-white">ML Classification</p>
            <p className="mt-1 text-xs text-slate-400">
              TF-IDF + Logistic Regression
            </p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
            READY
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
          <Sparkles className="text-cyan-400" size={22} />
          <div>
            <p className="text-sm font-semibold text-white">Gemini AI</p>
            <p className="mt-1 text-xs text-slate-400">
              AI-powered threat explanation
            </p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
            ENABLED
          </span>
        </div>
      </section>

      {/* Input section */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-7">

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-500/10 p-2.5">
            <ScanSearch className="text-cyan-400" size={22} />
          </div>
          <div>
            <h2 className="font-semibold text-white">Scan a Message</h2>
            <p className="mt-1 text-xs text-slate-400">
              Paste the message you want to analyse below.
            </p>
          </div>
        </div>

        <label className="mt-6 block text-sm font-medium text-slate-300">
          Message Content
        </label>

        <textarea
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            setError('')
          }}
          placeholder="Paste your SMS or WhatsApp message here..."
          rows={7}
          className="mt-3 w-full resize-y rounded-xl border border-slate-700 bg-[#080B12] p-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>Enter the complete message for better analysis.</span>
          <span>{message.length} characters</span>
        </div>

        {/* Sample messages */}
        <div className="mt-5">
          <p className="mb-3 text-xs font-semibold text-slate-400">
            TRY SAMPLE MESSAGES
          </p>

          <div className="flex flex-wrap gap-2">
            {sampleMessages.map((sample, index) => (
              <button
                key={index}
                type="button"
                disabled={loading || aiLoading}
                onClick={() => {
                  setMessage(sample)
                  setResult(null)
                  setError('')
                  setAiAnalysis('')
                  setAiError('')
                }}
                className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs text-slate-300 transition hover:border-blue-500/50 hover:text-cyan-400 disabled:opacity-50"
              >
                {index === 0
                  ? 'Bank alert'
                  : index === 1
                    ? 'Prize message'
                    : 'Normal message'}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={handleScan}
            disabled={loading || aiLoading || !message.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading || aiLoading ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <ShieldCheck size={18} />
            )}

            {loading
              ? 'Scanning Message...'
              : aiLoading
                ? 'Generating AI Analysis...'
                : 'Scan Message'}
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

          <div className="flex items-center gap-2">
            <ActivityIcon />
            <h2 className="text-lg font-semibold text-white">
              Scan Results
            </h2>
          </div>

          {/* ML result */}
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/10 p-2.5">
                  <BrainCircuit className="text-blue-400" size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">
                    Machine Learning Detection
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    TF-IDF + Logistic Regression
                  </p>
                </div>
              </div>

              <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                isSpam
                  ? 'border-red-500/30 bg-red-500/10 text-red-400'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              }`}>
                {isSpam ? 'SPAM DETECTED' : 'HAM DETECTED'}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-700 bg-[#080B12] p-4">
                <p className="text-xs text-slate-400">Prediction</p>
                <p className={`mt-2 text-2xl font-bold ${
                  isSpam ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {result.mlPrediction.prediction.toUpperCase()}
                </p>
              </div>

              <div className="rounded-lg border border-slate-700 bg-[#080B12] p-4">
                <p className="text-xs text-slate-400">Model Confidence</p>
                <p className="mt-2 text-2xl font-bold text-cyan-400">
                  {result.mlPrediction.confidence}%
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
                  <span className="text-slate-300">Ham Probability</span>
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

            {/* Important words */}
            <div className="mt-7 border-t border-slate-800 pt-5">
              <h4 className="text-sm font-semibold text-white">
                Important Words
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Features identified by the ML model.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {result.mlPrediction.important_words.length > 0 ? (
                  result.mlPrediction.important_words.map((word, index) => (
                    <span
                      key={index}
                      className="rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300"
                    >
                      {word}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">
                    No important words identified.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Risk interpretation */}
          {riskInterpretation && (
            <div className="rounded-xl border border-amber-500/20 bg-[#111827] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-500/10 p-2.5">
                  <AlertTriangle className="text-amber-400" size={22} />
                </div>
                <h3 className="font-semibold text-white">
                  Risk Interpretation
                </h3>
              </div>

              <h4 className={`mt-5 font-semibold ${
                isSpam ? 'text-red-400' : 'text-emerald-400'
              }`}>
                {riskInterpretation.title}
              </h4>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                {riskInterpretation.description}
              </p>

              <h4 className="mt-5 text-sm font-semibold text-white">
                Recommended Actions
              </h4>

              <ul className="mt-3 space-y-3">
                {riskInterpretation.recommendations.map((action, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-400">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Gemini AI */}
          
{/* Gemini AI Analysis */}
<div className="rounded-xl border border-blue-500/20 bg-[#111827] p-5 sm:p-6">

  {/* Header */}
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-cyan-500/10 p-2.5">
        <Sparkles className="text-cyan-400" size={22} />
      </div>

      <div>
        <h3 className="font-semibold text-white">
          AI-Powered Analysis
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Detailed message assessment by Gemini
        </p>
      </div>
    </div>

    {aiAnalysis && (
      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-medium text-emerald-400">
        ANALYSIS COMPLETE
      </span>
    )}
  </div>

  {/* Loading */}
  {aiLoading && (
    <div className="mt-6 flex items-center gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
      <LoaderCircle size={20} className="animate-spin text-cyan-400" />
      <div>
        <p className="text-sm font-medium text-white">
          Analysing message
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Gemini is evaluating the message for potential security risks...
        </p>
      </div>
    </div>
  )}

  {/* Error */}
  {aiError && (
    <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-400">
      {aiError}
    </div>
  )}

  {/* AI Response */}
  {aiAnalysis && (
    <div className="mt-6 space-y-5">

      <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
        <FileText size={17} className="text-cyan-400" />
        <h4 className="text-sm font-semibold text-white">
          Analysis Report
        </h4>
      </div>

      <div className="rounded-lg border border-slate-700/70 bg-[#0B1220] p-5 sm:p-6">
        <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">
          {aiAnalysis}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-cyan-500/10 bg-cyan-500/5 p-4">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-cyan-400" />
        <div>
          <h4 className="text-sm font-semibold text-slate-200">
            Security Guidance
          </h4>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            Review the AI findings carefully. Avoid sharing sensitive
            information or interacting with suspicious links. Verify
            unexpected messages through official communication channels.
          </p>
        </div>
      </div>

    </div>
  )}

  {/* Disclaimer */}
  <div className="mt-5 flex items-start gap-2 border-t border-slate-800 pt-4">
    <Info size={15} className="mt-0.5 shrink-0 text-slate-500" />
    <p className="text-xs leading-5 text-slate-500">
      AI-generated analysis is informational and may not always be
      accurate. Verify suspicious messages through official channels.
    </p>
  </div>
</div>

        </section>
      )}

    </div>
  )
}

function ActivityIcon() {
  return <Send size={18} className="text-cyan-400" />
}

export default MessageScanner
