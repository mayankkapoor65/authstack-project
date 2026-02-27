import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const C = {
  bg: '#0A0F1E', surface: '#111827', card: '#151E2D',
  border: '#1E2D45', accent: '#3B82F6', accentGlow: '#60A5FA',
  success: '#10B981', danger: '#EF4444', text: '#F1F5F9', muted: '#64748B',
}

const ROLE_COLORS = {
  admin:   { bg: '#1E3A5F', color: '#60A5FA', border: '#2563EB' },
  manager: { bg: '#1A3A2A', color: '#34D399', border: '#059669' },
  viewer:  { bg: '#3A2A1A', color: '#FBBF24', border: '#D97706' },
}

function Badge({ role }) {
  const rc = ROLE_COLORS[role] || ROLE_COLORS.viewer
  return (
    <span style={{
      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
      background: rc.bg, color: rc.color, border: `1px solid ${rc.border}`,
    }}>
      {role?.charAt(0).toUpperCase() + role?.slice(1)}
    </span>
  )
}

function NavItem({ icon, label, path, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
      textAlign: 'left', marginBottom: 4, fontSize: 14, fontWeight: 500,
      transition: 'all 0.15s',
      background: active ? `${C.accent}22` : 'transparent',
      color: active ? C.accentGlow : C.muted,
      borderLeft: active ? `2px solid ${C.accent}` : '2px solid transparent',
    }}>
      <span>{icon}</span>{label}
    </button>
  )
}

const NAV_BY_ROLE = {
  admin: [
    { icon: '📊', label: 'Overview',   path: '/dashboard/admin' },
    { icon: '👥', label: 'Users',      path: '/dashboard/admin/users' },
    { icon: '⚙️', label: 'System',     path: '/dashboard/admin/system' },
    { icon: '📄', label: 'Logs',       path: '/dashboard/admin/logs' },
  ],
  manager: [
    { icon: '📊', label: 'Overview',   path: '/dashboard/manager' },
    { icon: '👤', label: 'Team',       path: '/dashboard/manager/team' },
    { icon: '📁', label: 'Projects',   path: '/dashboard/manager/projects' },
  ],
  viewer: [
    { icon: '📊', label: 'Overview',   path: '/dashboard/viewer' },
    { icon: '📨', label: 'Shared',     path: '/dashboard/viewer/shared' },
  ],
}

export default function Layout({ children }) {
  const { user, role, logout } = useAuth()
  const navigate  = useNavigate()
  const { pathname } = useLocation()
  const [loggingOut, setLoggingOut] = useState(false)

  const navItems = NAV_BY_ROLE[role] || []

  const handleLogout = async () => {
    setLoggingOut(true)
    await logout()
    navigate('/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.bg, fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── Sidebar ── */}
      <aside style={{
        width: 240, background: C.surface, borderRight: `1px solid ${C.border}`,
        display: 'flex', flexDirection: 'column', flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ padding: '24px 20px', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
            }}>🔐</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>AuthStack</div>
              <div style={{ fontSize: 11, color: C.muted }}>Role-Based System</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
          {navItems.map(item => (
            <NavItem
              key={item.path}
              {...item}
              active={pathname === item.path}
              onClick={() => navigate(item.path)}
            />
          ))}
        </nav>

        {/* User footer */}
        <div style={{ padding: '16px 20px', borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #6366F1, #3B82F6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700, color: '#fff',
            }}>
              {(user?.displayName || user?.email || '?')[0].toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.displayName || user?.email}
              </div>
              <Badge role={role} />
            </div>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            style={{
              width: '100%', padding: '8px', borderRadius: 8,
              border: `1px solid ${C.border}`, background: 'transparent',
              color: C.muted, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#2D1515'; e.currentTarget.style.color = '#FCA5A5'; e.currentTarget.style.borderColor = C.danger }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.muted; e.currentTarget.style.borderColor = C.border }}
          >
            {loggingOut ? 'Signing out…' : '↩ Sign out'}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto' }}>
        {/* Top bar */}
        <header style={{
          padding: '18px 32px', borderBottom: `1px solid ${C.border}`,
          background: C.surface, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: C.text, margin: 0 }}>
              {navItems.find(n => n.path === pathname)?.label || 'Dashboard'}
            </h1>
            <p style={{ fontSize: 12, color: C.muted, margin: '4px 0 0' }}>
              Authenticated via Firebase · Role verified by Django
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.success, boxShadow: `0 0 8px ${C.success}` }} />
            <span style={{ fontSize: 12, color: C.muted }}>Django API Live</span>
          </div>
        </header>

        <div style={{ flex: 1, padding: 32 }}>
          {children}
        </div>
      </main>
    </div>
  )
}
