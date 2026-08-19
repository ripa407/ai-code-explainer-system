import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import VerifyOtp from './pages/VerifyOtp.jsx'
import Dashboard from './pages/Dashboard.jsx'
import CodeExplainer from './pages/CodeExplainer.jsx'
import History from './pages/History.jsx'
import Saved from './pages/Saved.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  return (
    <Routes>
      <Route path=/login element={<Login />} />
      <Route path=/register element={<Register />} />
      <Route path=/verify-otp element={<VerifyOtp />} />
      <Route path=/dashboard element={<Dashboard />} />
      <Route path=/code-explainer element={<CodeExplainer />} />
      <Route path=/explainer element={<CodeExplainer />} />
      <Route path=/history element={<History />} />
      <Route path=/saved element={<Saved />} />
      <Route path=/settings element={<Settings />} />
      <Route path=* element={<Navigate to=/code-explainer replace />} />
    </Routes>
  )
}