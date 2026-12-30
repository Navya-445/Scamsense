
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  MessageSquare,
  Mail,
  ScanSearch,
  AlertTriangle,
  CheckCircle2,
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Zap
} from 'lucide-react'

function Home() {
  // Static demonstration values — not connected to scan history or database.
  const stats = [
    {
      title: 'Total Scans',
      value: '1,248',
      description: 'Messages and emails analysed',
      icon: ScanSearch,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10'
    },
    {
      title: 'Spam Detected',
      value: '386',
      description: 'Potential spam and phishing',
      icon: AlertTriangle,
      color: 'text-rose-400',
      bg: 'bg-rose-400/10'
    },
    {
      title: 'Legitimate Messages',
      value: '862',
      description: 'Classified as legitimate',
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    },
    {
      title: 'AI Analysis',
      value: 'Gemini',
      description: 'AI-powered threat explanations',
      icon: BrainCircuit,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10'
    }
  ]

  const scanners = [
    {
      title: 'Message Scanner',
      description:
        'Scan SMS and WhatsApp messages to identify spam, phishing attempts and suspicious content.',
      icon: MessageSquare,
      path: '/message-scanner',
      label: 'Scan a Message',
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10'
    },
    {
      title: 'Email Scanner',
      description:
        'Analyse email sender, subject and content to identify potential spam and phishing threats.',
      icon: Mail,
      path: '/email-scanner',
      label: 'Scan an Email',
      color: 'text-blue-400',
      bg: 'bg-blue-400/10'
    }
  ]

  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-cyan-400">
            SECURITY OVERVIEW
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome to ScamSense
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Identify suspicious messages and emails through intelligent
            machine learning and AI-powered analysis.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-medium text-emerald-400">
            Security workspace
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            Security Overview
          </h2>
          <span className="text-xs text-slate-500">
            Platform snapshot
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-800 bg-[#111827] p-5 transition duration-300 hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                    <Icon size={21} className={stat.color} />
                  </div>
                  <Activity size={17} className="text-slate-600" />
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  {stat.title}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {stat.value}
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>

        <p className="mt-2 text-[11px] text-slate-600">
          * Statistics shown are illustrative demonstration values.
        </p>
      </section>

      {/* Quick scanner access */}
      <section>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-white">
            Security Scanners
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Select a scanner to analyse messages or emails.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {scanners.map((scanner) => {
            const Icon = scanner.icon

            return (
              <Link
                key={scanner.path}
                to={scanner.path}
                className="group rounded-xl border border-slate-800 bg-[#111827] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#151F30]"
              >
                <div className="flex items-start justify-between">
                  <div className={`rounded-xl p-3 ${scanner.bg}`}>
                    <Icon size={25} className={scanner.color} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {scanner.title}
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                  {scanner.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400">
                  {scanner.label}
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Technology overview */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-white">
          Detection Technology
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2.5">
                <BrainCircuit className="text-blue-400" size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Machine Learning</h3>
                <p className="text-xs text-slate-500">
                  TF-IDF + Logistic Regression
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Trained machine learning models classify SMS messages
              and emails as spam or legitimate using text classification
              techniques.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-cyan-500/10 p-2.5">
                <Zap className="text-cyan-400" size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Gemini AI Analysis</h3>
                <p className="text-xs text-slate-500">
                  AI-powered explanations
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Gemini provides contextual explanations, identifies
              suspicious indicators and offers recommendations
              to help users recognise potential threats.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500">
        <span>Fraud Shield AI · Intelligent Scam Detection</span>
        <span className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-cyan-400" />
          ML + Gemini AI
        </span>
      </div>

    </div>
  )
}

export default Home
