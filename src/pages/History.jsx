import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Code2,
  History as HistoryIcon,
  Bookmark,
  Settings,
  Search,
  Bell,
  Plus,
  Filter,
  Download,
  FileText,
  FileCode2,
  Component,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Zap,
  ChevronDown,
  HelpCircle,
  X
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/code-explainer' },
  { label: 'History', icon: HistoryIcon, path: '/history', active: true },
  { label: 'Saved', icon: Bookmark, path: null },
  { label: 'Settings', icon: Settings, path: null }
]

const FILE_ICONS = {
  PYTHON: { icon: FileText, color: 'text-cyan-600', border: 'border-cyan-500' },
  GO: { icon: FileCode2, color: 'text-slate-500', border: 'border-slate-400' },
  TYPESCRIPT: { icon: Component, color: 'text-rose-600', border: 'border-rose-500' }
}

const STATUS_STYLES = {
  warning: { icon: AlertTriangle, color: 'text-amber-600' },
  success: { icon: CheckCircle2, color: 'text-emerald-600' },
  critical: { icon: AlertCircle, color: 'text-rose-600' },
  performance: { icon: Zap, color: 'text-sky-600' }
}

const analyses = [
  {
    file: 'auth_service.py',
    lang: 'PYTHON',
    date: 'OCT 24, 2023 · 14:32:05',
    statusType: 'warning',
    status: '3 Optimizations Found',
    desc: 'Refactoring suggested for async handlers'
  },
  {
    file: 'stream_processor.go',
    lang: 'GO',
    date: 'OCT 23, 2023 · 09:15:44',
    statusType: 'success',
    status: 'No issues detected',
    desc: 'Clean logic flow across 14 modules'
  },
  {
    file: 'UserDashboard.tsx',
    lang: 'TYPESCRIPT',
    date: 'OCT 22, 2023 · 17:50:12',
    statusType: 'critical',
    status: '1 Critical Security Bug',
    desc: 'Improper prop validation in Shell component'
  },
  {
    file: 'query_builder.py',
    lang: 'PYTHON',
    date: 'OCT 20, 2023 · 11:05:30',
    statusType: 'performance',
    status: '5 Performance Hints',
    desc: 'Suboptimal join operations detected'
  }
]

export default function History() {
  const navigate = useNavigate()
  const [showToast, setShowToast] = useState(true)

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

        <div className="p-5 w-full hidden md:block space-y-4">
          <button className="w-full flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold rounded-lg py-2.5">
            <Plus size={16} /> New Analysis
          </button>
          <button className="w-full flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
            <HelpCircle size={16} /> Support
          </button>
        </div>
      </aside>

      <main className="flex-1">
        <header className="flex items-center gap-4 px-5 md:px-8 py-4 border-b border-slate-200 bg-white">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search history, file names, or outcomes..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button className="ml-auto text-slate-500">
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">Alex Chen</span>
            <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center text-sm font-semibold">
              A
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Analysis History</h2>
              <p className="text-sm text-slate-500 mt-1">
                Review and re-run past logic audits and performance profiles.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Filter size={15} /> Filter
              </button>
              <button className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Download size={15} /> Export Logs
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {analyses.map((item) => {
              const fileMeta = FILE_ICONS[item.lang]
              const FileIcon = fileMeta.icon
              const statusMeta = STATUS_STYLES[item.statusType]
              const StatusIcon = statusMeta.icon

              return (
                <div
                  key={item.file}
                  className={`bg-white rounded-xl border border-slate-200 border-l-4 ${fileMeta.border} p-5 flex flex-col sm:flex-row sm:items-center gap-4`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileIcon size={20} className={fileMeta.color} />
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 truncate">{item.file}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{item.date}</p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold uppercase bg-slate-100 text-slate-500 px-2.5 py-1 rounded w-fit">
                    {item.lang}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p className={`flex items-center gap-1.5 text-sm font-semibold ${statusMeta.color}`}>
                      <StatusIcon size={15} /> {item.status}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex justify-center pt-2">
            <button className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700">
              <ChevronDown size={16} /> Load More Analyses
            </button>
          </div>
        </div>
      </main>

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-white border border-slate-200 rounded-xl shadow-lg p-4 flex items-center gap-3 max-w-xs">
          <div className="w-11 h-11 rounded-full border-4 border-cyan-400 flex items-center justify-center text-xs font-bold text-cyan-600 shrink-0">
            55%
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">system_core.rs</p>
            <p className="text-xs text-slate-400">Analyzing complexity...</p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-slate-400 hover:text-slate-600 ml-2">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}