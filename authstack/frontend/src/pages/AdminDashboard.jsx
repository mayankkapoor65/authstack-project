import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import { useAuth } from '../contexts/AuthContext'

const C = { card: '#151E2D', border: '#1E2D45', accent: '#3B82F6', success: '#10B981', danger: '#EF4444', muted: '#64748B', text: '#F1F5F9', surface: '#111827' }

const STATS = [
  { icon: '👥', label: 'Total Users',      value: '2,847', delta: '↑ +12% this month' },
  { icon: '🟢', label: 'Active Sessions',  value: '143',   delta: '↑ +5% today' },
  { icon: '⚡', label: 'API Calls Today',  value: '98.2K', delta: '↑ +23% vs yesterday' },
  { icon: '❤️', label: 'System Health',    value: '99.9%', delta: 'All systems optimal' },
]

const USERS = [
  { name: 'Babar singh ',   email: 'admin@company.com',   role: 'admin',   status: 'Active',   last: '2 min ago' },
  { name: 'Sara Patel',  email: 'manager@company.com', role: 'manager', status: 'Active',   last: '1 hr ago' },
  { name: 'Rajesh shah',   email: 'viewer@company.com',  role: 'viewer',  status: 'Active',   last: '3 hr ago' },
  { name: 'Maya Roy',    email: 'maya@company.com',    role: 'viewer',  status: 'Inactive', last: '2 days ago' },
]

const ROLE_BADGE = {
  admin:   { bg: '#1E3A5F', color: '#60A5FA' },
  manager: { bg: '#1A3A2A', color: '#34D399' },
  viewer:  { bg: '#3A2A1A', color: '#FBBF24' },
}

const PERMS = [
  { label: 'View Dashboard',    has: true },
  { label: 'Edit Records',      has: true },
  { label: 'Manage Team',       has: true },
  { label: 'System Settings',   has: true },
  { label: 'User Management',   has: true },
  { label: 'Delete Records',    has: true },
]

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <Layout>
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0 }}>
          Welcome back, {user?.displayName || 'Admin'} 👋
        </h2>
        <p style={{ color: C.muted, fontSize: 14, marginTop: 6 }}>
          You have full system access · Firebase UID: <code style={{ color: C.accent, fontSize: 12 }}>{user?.uid || 'loading…'}</code>
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
        {STATS.map((s, i) => <StatCard key={i} {...s} delay={i * 80} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* Users table */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: C.text }}>All Users</h3>
            <span style={{ fontSize: 12, color: C.muted }}>4 total</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#0F1929' }}>
                {['Name', 'Role', 'Status', 'Last Active'].map(h => (
                  <th key={h} style={{ padding: '10px 24px', textAlign: 'left', fontSize: 11, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {USERS.map((u, i) => (
                <tr key={i} style={{ borderTop: `1px solid ${C.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = '#0F1929'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 24px' }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{u.email}</div>
                  </td>
                  <td style={{ padding: '14px 24px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, ...ROLE_BADGE[u.role] }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: '14px 24px' }}>
                    <span style={{ fontSize: 12, color: u.status === 'Active' ? C.success : C.muted }}>
                      {u.status === 'Active' ? '● ' : '○ '}{u.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 24px', fontSize: 12, color: C.muted }}>{u.last}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Permissions */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: C.text }}>Admin Permissions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PERMS.map(p => (
              <div key={p.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 14px', background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`,
              }}>
                <span style={{ fontSize: 13, color: C.text }}>{p.label}</span>
                <span style={{ color: p.has ? C.success : C.danger }}>{p.has ? '✓' : '✗'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
