
import { useLocation } from 'react-router-dom'
import { Search, Bell, ShieldCheck } from 'lucide-react'

const pageDetails: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Security Dashboard',
    subtitle: 'Overview of your AI-powered security monitoring'
  },
  '/message-scanner': {
    title: 'Message Scanner',
    subtitle: 'Detect suspicious messages using machine learning and AI'
  },
  '/email-scanner': {
    title: 'Email Scanner',
    subtitle: 'Analyse emails for spam and phishing indicators'
  },
  '/history': {
    title: 'Scan History',
    subtitle: 'Review your previous message and email scans'
  },
  '/how-it-works': {
    title: 'How It Works',
    subtitle: 'Explore the technology behind Fraud Shield AI'
  },
  '/about': {
    title: 'About Project',
    subtitle: 'Learn more about the Fraud Shield AI platform'
  },
  '/url-scanner': {
    title: 'URL Scanner',
    subtitle: 'Analyse suspicious website links'
  }
}

function Header() {
  const location = useLocation()

  const currentPage = pageDetails[location.pathname] || {
    title: 'Fraud Shield AI',
    subtitle: 'AI-powered security platform'
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-slate-800 bg-[#0B0F17]/95 px-6 backdrop-blur-xl lg:px-8">

      {/* Page title */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <ShieldCheck size={15} className="text-cyan-400" />
          <span className="text-[10px] font-semibold tracking-[2px] text-cyan-400">
            Scam Sense
          </span>
        </div>

        <h2 className="text-lg font-semibold text-white">
          {currentPage.title}
        </h2>

        <p className="hidden text-xs text-slate-400 sm:block">
          {currentPage.subtitle}
        </p>
      </div>

      {/* Header actions */}
      <div className="flex items-center gap-3">

        <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          <span className="text-xs text-slate-300">
            ML + Gemini AI
          </span>
        </div>

        <button
          type="button"
          aria-label="Search"
          className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-cyan-400"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-cyan-400"
        >
          <Bell size={18} />
        </button>

      </div>
    </header>
  )
}

export default Header
