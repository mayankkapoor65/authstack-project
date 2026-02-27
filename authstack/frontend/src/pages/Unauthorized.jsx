import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Unauthorized() {
  const navigate = useNavigate()
  const { role } = useAuth()
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#0A0F1E', fontFamily: "'DM Sans', sans-serif", gap: 16,
    }}>
      <span style={{ fontSize: 56 }}>🚫</span>
      <h1 style={{ color: '#F1F5F9', margin: 0 }}>Access Denied</h1>
      <p style={{ color: '#64748B', margin: 0 }}>You don't have permission to view this page.</p>
      <button onClick={() => navigate(`/dashboard/${role || 'viewer'}`)} style={{
        marginTop: 8, padding: '10px 24px', borderRadius: 10, border: 'none',
        background: '#3B82F6', color: '#fff', fontSize: 14, cursor: 'pointer', fontWeight: 600,
      }}>← Back to My Dashboard</button>
    </div>
  )
}
