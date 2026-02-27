import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

// Verify Firebase ID token with Django 
export const verifyTokenWithDjango = async (idToken) => {
  const { data } = await api.post('/auth/verify/', { token: idToken })
  return data // { uid, email, role, name }
}

//  Health check
export const checkHealth = async () => {
  const { data } = await api.get('/auth/health/')
  return data
}

export default api
