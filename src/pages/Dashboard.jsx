import { useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Code2,
  History,
  Bookmark,
  Settings,
  Search,
  Bell,
  HelpCircle,
  Plus,
  Star
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/code-explainer' },
  { label: 'History', icon: History, path: '/history' },
  { label: 'Saved', icon: Bookmark, path: '/saved' },
  { label: 'Settings', icon: Settings, path: '/Settings' }
]

const snippets = [
  {
    title: 'Auth Middleware',
    lang: 'PYTHON',
    desc: 'Robust JWT verification and role-based access control wrapper for FastAPI...',
    time: '2d ago',
    tag: 'Critical'
  },
  {
    title: 'Data Streamer',
    lang: 'TYPESCRIPT',
    desc: 'High-performance WebSocket listener for real-time market data ingestion...',
    time: '1w ago',
    tag: 'Pipeline'
  },
  {
    title: 'SQL Optimizer',
    lang: 'POSTGRESQL',
    desc: 'Complex recursive CTE for traversing hierarchical organizational data trees...',
    time: 'Oct 24',
    tag: 'Query-Ops'
  },
  {
    title: 'Rate Limiter',
    lang: 'GO',
    desc: 'Token bucket implementation for per-user API throttling across services...',
    time: '3d ago',
    tag: 'Infra'
  },
  {
    title: 'Cache Invalidator',
    lang: 'TYPESCRIPT',
    desc: 'Event-driven cache busting logic tied to upstream webhook triggers...',
    time: '5d ago',
    tag: 'Pipeline'
  },
  {
    title: 'Retry Wrapper',
    lang: 'PYTHON',
    desc: 'Exponential backoff decorator for flaky third-party API calls...',
    time: '1w ago',
    tag: 'Critical'
  }
]

export default function Saved() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <aside className="w-full md:w-60 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex md:flex-col justify-between">
        <div className="p-5 w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900">AI Codex</h1>
            <p className="text-[11px] tracking-widest text-slate-400 uppercase">Pro Developer</p>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map(({ label, icon: Icon, path, active }) => (
              <button
                key={label}
                onClick={() => path && navigate(path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-cyan-50 text-cyan-600 border-l-4 border-cyan-500'
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-5 w-full hidden md:block">
          <button className="w-full flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold rounded-lg py-2.5 mb-4">
            <Plus size={16} /> New Analysis
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center text-sm font-semibold">
              A
            </div>
            <span className="text-sm font-medium text-slate-700">Alex Chen</span>
          </div>
        </div>
      </aside>

      <main className="flex-1">
        <header className="flex items-center gap-4 px-5 md:px-8 py-4 border-b border-slate-200 bg-white">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search saved snippets..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button className="ml-auto text-slate-500">
            <Bell size={20} />
          </button>
          <button className="text-slate-500">
            <HelpCircle size={20} />
          </button>
        </header>

        <div className="p-5 md:p-8 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Saved Snippets</h2>
            <p className="text-sm text-slate-500 mt-1">Your recurring architectural blocks</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {snippets.map((s) => (
              <div key={s.title} className="bg-white border border-slate-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-900 text-sm">{s.title}</h4>
                  <span className="text-[10px] font-semibold uppercase bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                    {s.lang}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2">{s.desc}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                  <span>{s.time}</span>
                  <span className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400 fill-amber-400" /> {s.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}