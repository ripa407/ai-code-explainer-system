import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

export const loginUser = (email, password) =>
  client.post('/api/auth/login', { email, password })

export const registerUser = (name, email, phone, password) =>
  client.post('/api/v1/user/create', { name, email, phone, password })

export const verifyOtp = (email, otp) =>
  client.post('/api/v1/user/verify-otp', { email, otp })