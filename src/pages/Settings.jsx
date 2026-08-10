import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  Code2,
  History as HistoryIcon,
  Bookmark,
  Settings as SettingsIcon,
  Search,
  Bell,
  HelpCircle,
  Plus,
  User,
  ShieldCheck
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Code Explainer', icon: Code2, path: '/explainer' },
  { label: 'History', icon: HistoryIcon, path: '/history' },
  { label: 'Saved', icon: Bookmark, path: '/saved' },
  { label: 'Settings', icon: SettingsIcon, path: '/settings', active: true }
]

export default function Settings() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: 'Alex Chen',
    email: 'alex.chen@logiclens.ai',
    bio: 'Experienced developer focused on large-scale AI integrations and backend system optimization. Building the next generation of logic analysis tools with LogicLens.'
  })

  const handleReset = () => {
    setForm({
      name: 'Alex Chen',
      email: 'alex.chen@logiclens.ai',
      bio: 'Experienced developer focused on large-scale AI integrations and backend system optimization. Building the next generation of logic analysis tools with LogicLens.'
    })
  }

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    navigate('/login')
  }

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
            <button
              onClick={() => navigate('/explainer')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold bg-cyan-400 text-slate-900 mt-2"
            >
              <Plus size={18} /> New Analysis
            </button>
          </nav>
        </div>

        <div className="p-5 w-full hidden md:block">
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
              placeholder="Search documentation or profile..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button className="ml-auto relative text-slate-500">
            <Bell size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-500" />
          </button>
          <button className="text-slate-500"><HelpCircle size={20} /></button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700 hidden sm:inline">Alex Chen</span>
            <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-semibold">
              AC
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border-l-4 border-cyan-400 border-t border-r border-b border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-xl bg-slate-800 flex items-center justify-center text-white text-2xl font-bold">
                  AC
                </div>
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyan-500 border-2 border-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{form.name}</h2>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                  <Code2 size={14} /> Senior Full-Stack Architect
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {['PYTHON', 'REACT', 'RUST'].map((tag) => (
                    <span key={tag} className="text-xs font-semibold bg-slate-100 text-slate-500 px-2.5 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Analysis Score</p>
              <p className="text-5xl font-bold text-cyan-500 mt-2">98.4</p>
              <p className="text-xs text-slate-400 mt-1">Top 2% Globally</p>
              <div className="h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '98%' }} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="flex items-center gap-2 font-bold text-teal-700">
                  <User size={18} /> Account Details
                </h3>
                <span className="text-xs text-slate-400">Last updated: 2 days ago</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">Full Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">Email Address</label>
                  <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold text-slate-500 mb-2">Professional Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
                />
              </div>

              <div className="flex items-center gap-3 mt-5">
                <button className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-lg">
                  Save Changes
                </button>
                <button
                  onClick={handleReset}
                  className="border border-slate-200 text-slate-700 font-semibold text-sm px-5 py-2.5 rounded-lg"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Security</h3>
                  <ShieldCheck size={18} className="text-slate-300" />
                </div>
                <div className="flex items-center justify-between mt-4 text-sm">
                  <span className="text-slate-500">2FA Status</span>
                  <span className="flex items-center gap-1.5 text-cyan-600 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-cyan-500" /> ENABLED
                  </span>
                </div>
                <div className="mt-4 space-y-2">
                  <button className="w-full border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-700">
                    Change Password
                  </button>
                  <button className="w-full border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-700">
                    Manage Sessions
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900">API Quota</h3>
                <div className="flex items-center justify-between mt-4 text-sm">
                  <span className="text-slate-500">Monthly Usage</span>
                  <span className="font-semibold text-slate-800">8.4k / 10k</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-slate-800 rounded-full" style={{ width: '84%' }} />
                </div>
                <p className="text-xs text-slate-400 mt-2">Resets in 12 days</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <button
              onClick={handleLogout}
              className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-lg"
            >
              Log Out
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}