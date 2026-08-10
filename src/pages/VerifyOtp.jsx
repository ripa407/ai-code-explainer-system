import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { verifyOtp } from '../api/client.js'

export default function VerifyOtp() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(state?.email || '')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !otp) {
      setError('Email and OTP are required')
      return
    }
    setLoading(true)
    try {
      await verifyOtp(email, otp)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-teal-700 text-center">Verify Your Email</h2>
        <p className="text-sm text-slate-500 mt-1 text-center">
          Enter the OTP code sent to your email.
        </p>

        {error && (
          <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              OTP Code
            </label>
            <input
              type="text"
              placeholder="6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-400 hover:bg-cyan-500 disabled:opacity-60 text-slate-900 font-semibold rounded-lg py-3 transition"
          >
            {loading ? 'Verifying...' : 'Verify Account'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Back to <Link to="/login" className="text-teal-700 font-semibold">Log in</Link>
        </p>
      </div>
    </div>
  )
}