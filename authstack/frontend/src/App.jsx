import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login          from './pages/Login'
import AdminDashboard   from './pages/AdminDashboard'
import ManagerDashboard from './pages/ManagerDashboard'
import ViewerDashboard  from './pages/ViewerDashboard'
import Unauthorized     from './pages/Unauthorized'

// Redirect / based on current role
function RootRedirect() {
  const { user, role, loading } = useAuth()
  if (loading) return null
  if (!user)   return <Navigate to="/login" replace />
  return <Navigate to={`/dashboard/${role}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/"            element={<RootRedirect />} />
      <Route path="/login"       element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Admin — only role: admin */}
      <Route path="/dashboard/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />

      {/* Manager — role: admin or manager */}
      <Route path="/dashboard/manager" element={
        <ProtectedRoute allowedRoles={['admin', 'manager']}>
          <ManagerDashboard />
        </ProtectedRoute>
      } />

      {/* Viewer — any authenticated role */}
      <Route path="/dashboard/viewer" element={
        <ProtectedRoute allowedRoles={['admin', 'manager', 'viewer']}>
          <ViewerDashboard />
        </ProtectedRoute>
      } />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
