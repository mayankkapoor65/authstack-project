import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// Loading spinner shown while auth state initialises
function Loader() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', background: '#0A0F1E', gap: 16,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '3px solid #1E2D45', borderTop: '3px solid #3B82F6',
        animation: 'spin 0.8s linear infinite',
      }} />
      <span style={{ color: '#64748B', fontSize: 14 }}>Checking session…</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

/**
 * allowedRoles: array of roles that can access this route
 * e.g. allowedRoles={['admin']}  or  allowedRoles={['admin','manager']}
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, role, loading } = useAuth()

  if (loading)                                       return <Loader />
  if (!user)                                         return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(role))  return <Navigate to="/unauthorized" replace />

  return children
}
