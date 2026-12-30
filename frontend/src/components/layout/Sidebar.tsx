
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquare,
  Mail,
  History,
  BrainCircuit,
  Info,
  ShieldCheck,
  ScanSearch
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Message Scanner', path: '/message-scanner', icon: MessageSquare },
  { name: 'Email Scanner', path: '/email-scanner', icon: Mail },
  { name: 'Scan History', path: '/history', icon: History },
  //{ name: 'How It Works', path: '/how-it-works', icon: BrainCircuit },
  //{ name: 'About Project', path: '/about', icon: Info }
]

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-800 bg-[#0B0F17]">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 text-cyan-400">
          <ShieldCheck size={25} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide text-white">
            Scam<span className="text-cyan-400">Sense</span>
          </h1>
          <p className="text-[10px] tracking-[2px] text-slate-500">
            AI SECURITY PLATFORM
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 pt-7">
        <p className="mb-4 px-3 text-[10px] font-semibold tracking-[2px] text-slate-500">
          
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${
                    isActive
                      ? 'border border-blue-500/30 bg-blue-600/15 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Bottom status */}
      <div className="mt-auto p-4">
        <div className="rounded-xl border border-slate-800 bg-[#111827] p-4">
          <div className="mb-2 flex items-center gap-2">
            <ScanSearch size={17} className="text-cyan-400" />
            <span className="text-xs font-semibold text-white">
              Security Scanner
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs text-slate-400">
              Platform available
            </span>
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] text-slate-600">
          Scam Sense · v1.0
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
