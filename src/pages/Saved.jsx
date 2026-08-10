import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Code2,
  History as HistoryIcon,
  Bookmark,
  Settings,
  Search,
  Bell,
  HelpCircle,
  Plus,
  Filter,
  ChevronDown,
  Download,
  Eye,
  Trash2,
  FileText
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/explainer' },
  { label: 'History', icon: HistoryIcon, path: '/history' },
  { label: 'Saved', icon: Bookmark, path: '/saved', active: true },
  { label: 'Settings', icon: Settings, path: '/settings' }
]

const initialRows = [
  { file: 'auth_middleware.py', lang: 'Python', level: 'Medium', color: 'bg-amber-400', date: 'Oct 24, 2023' },
  { file: 'data_stream.go', lang: 'Go', level: 'Hard', color: 'bg-red-500', date: 'Oct 22, 2023' },
  { file: 'user_hook.ts', lang: 'TypeScript', level: 'Easy', color: 'bg-emerald-500', date: 'Oct 19, 2023' },
  { file: 'concurrency_utils.rs', lang: 'Rust', level: 'Hard', color: 'bg-red-500', date: 'Oct 15, 2023' }
]

export default function Saved() {
  const navigate = useNavigate()
  const [rows, setRows] = useState(initialRows)
  const [query, setQuery] = useState('')

  const handleDelete = (file) => {
    setRows((prev) => prev.filter((r) => r.file !== file))
  }

  const filtered = rows.filter((r) => r.file.toLowerCase().includes(query.toLowerCase()))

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
                onClick={() => navigate(path)}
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
          <button
            onClick={() => navigate('/explainer')}
            className="w-full flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold rounded-lg py-2.5 mb-4"
          >
            <Plus size={16} /> New Analysis
          </button>
          <button onClick={() => navigate('/settings')} className="w-full flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center text-sm font-semibold">
              A
            </div>
            <span className="text-sm font-medium text-slate-700">Alex Chen</span>
          </button>
        </div>
      </aside>

      <main className="flex-1">
        <header className="flex items-center gap-4 px-5 md:px-8 py-4 border-b border-slate-200 bg-white">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search explanations, snippets, or tags..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button className="ml-auto text-slate-500"><Bell size={20} /></button>
          <button className="text-slate-500"><HelpCircle size={20} /></button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700 hidden sm:inline">Alex Chen</span>
            <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-semibold">
              AC
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Saved Library</h2>
                <p className="text-sm text-slate-500 mt-1">Manage and review your saved technical breakdowns.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600">
                  <Filter size={14} /> Filter by Date <ChevronDown size={14} />
                </button>
                <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600">
                  {'</>'} Language <ChevronDown size={14} />
                </button>
                <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700">
                  <Download size={14} /> Export
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-semibold text-slate-400 uppercase">
                    <th className="px-4 py-3">Filename</th>
                    <th className="px-4 py-3">Language</th>
                    <th className="px-4 py-3">Difficulty Level</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row, i) => (
                    <tr key={row.file} className={i !== filtered.length - 1 ? 'border-b border-slate-100' : ''}>
                      <td className="px-4 py-4 flex items-center gap-2 font-medium text-slate-800">
                        <FileText size={16} className="text-cyan-500" /> {row.file}
                      </td>
                      <td className="px-4 py-4">
                        <span className="bg-cyan-50 text-cyan-600 text-xs font-semibold px-2 py-1 rounded">
                          {row.lang}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <span className={`w-2 h-2 rounded-full ${row.color}`} /> {row.level}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-500">{row.date}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3 text-slate-400">
                          <button aria-label="View"><Eye size={16} /></button>
                          <button aria-label="Delete" onClick={() => handleDelete(row.file)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                        No saved explanations found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-5">
              <p className="text-sm text-slate-500">Showing 1 to {filtered.length} of 48 saved explanations</p>
              <div className="flex items-center gap-2">
                <button disabled className="border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-300">
                  Previous
                </button>
                <button className="border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}