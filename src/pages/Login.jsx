import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Terminal, Cloud, BarChart3 } from 'lucide-react'
import { loginUser } from '../api/client.js'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.email) errs.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return
    setLoading(true)
    try {
      const { data } = await loginUser(form.email, form.password)
      if (data?.accessToken) localStorage.setItem('accessToken', data.accessToken)
      navigate('/dashboard')
    } catch (err) {
      setServerError(err.response?.data?.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
        <BarChart3 size={26} />
      </div>
      <h1 className="text-2xl font-bold text-teal-700 mt-4">AI Codex</h1>
      <p className="text-sm text-slate-500 mt-1">Technical Sophistication Engine</p>

      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-slate-200 p-8 mt-6">
        <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
        <p className="text-sm text-slate-500 mt-1">Enter your credentials to access your dashboard.</p>

        {serverError && (
          <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="developer@logiclens.ai"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full rounded-lg border ${
                errors.email ? 'border-red-400' : 'border-slate-200'
              } bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-semibold text-teal-700">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={`w-full rounded-lg border ${
                  errors.password ? 'border-red-400' : 'border-slate-200'
                } bg-slate-50 px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-400 hover:bg-cyan-500 disabled:opacity-60 text-slate-900 font-semibold rounded-lg py-3 transition"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-xs text-slate-400">OR CONTINUE WITH</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-700">
            <Terminal size={16} /> GitHub
          </button>
          <button className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2.5 text-sm font-medium text-slate-700">
            <Cloud size={16} /> Google
          </button>
        </div>
      </div>

      <p className="text-sm text-slate-500 mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-teal-700 font-semibold">
          Register
        </Link>
      </p>
    </div>
  )
}