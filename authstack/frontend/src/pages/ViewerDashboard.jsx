import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import { useAuth } from '../contexts/AuthContext'

const C = { card: '#151E2D', border: '#1E2D45', accent: '#3B82F6', success: '#10B981', danger: '#EF4444', muted: '#64748B', text: '#F1F5F9', surface: '#111827' }

const STATS = [
  { icon: '📊', label: 'Reports Viewed',  value: '31',       delta: 'This month' },
  { icon: '📨', label: 'Shared With Me',  value: '12',       delta: '3 unread' },
  { icon: '🕐', label: 'Last Login',      value: 'Today',    delta: '2:45 PM' },
  { icon: '👁️', label: 'Access Level',    value: 'Viewer',   delta: 'Read-only' },
]

const REPORTS = [
  { title: 'Q4 2024 Sales Report',   sharedBy: 'Sara Patel',  date: 'Feb 20', read: true },
  { title: 'System Performance',     sharedBy: 'Babar Singh',   date: 'Feb 19', read: true },
  { title: 'Team KPI Dashboard',     sharedBy: 'Sara Patel',  date: 'Feb 18', read: false },
  { title: 'Annual Budget Overview', sharedBy: 'Rajesh shah',   date: 'Feb 15', read: false },
]

const PERMS = [
  { label: 'View Dashboard',  has: true },
  { label: 'Edit Records',    has: false },
  { label: 'Manage Team',     has: false },
  { label: 'System Settings', has: false },
  { label: 'User Management', has: false },
  { label: 'Delete Records',  has: false },
]

export default function ViewerDashboard() {
  const { user } = useAuth()

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0 }}>
          Welcome, {user?.displayName || 'Viewer'} 👋
        </h2>
        <p style={{ color: C.muted, fontSize: 14, marginTop: 6 }}>Read-only access · Viewer role</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
        {STATS.map((s, i) => <StatCard key={i} {...s} delay={i * 80} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Shared reports */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${C.border}` }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: C.text }}>Shared Reports</h3>
          </div>
          {REPORTS.map((r, i) => (
            <div key={i} style={{
              padding: '16px 24px', borderTop: i > 0 ? `1px solid ${C.border}` : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              cursor: 'default',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#0F1929'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 20 }}>📄</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.text, display: 'flex', alignItems: 'center', gap: 8 }}>
                    {r.title}
                    {!r.read && <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.accent, display: 'inline-block' }} />}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>Shared by {r.sharedBy} · {r.date}</div>
                </div>
              </div>
              <button style={{
                padding: '6px 14px', borderRadius: 8, border: `1px solid ${C.border}`,
                background: 'transparent', color: C.muted, fontSize: 12, cursor: 'pointer',
              }}>View</button>
            </div>
          ))}
        </div>

        {/* Permissions */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: C.text }}>Your Permissions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PERMS.map(p => (
              <div key={p.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 14px', background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`,
              }}>
                <span style={{ fontSize: 13, color: p.has ? C.text : C.muted }}>{p.label}</span>
                <span style={{ color: p.has ? C.success : C.danger }}>{p.has ? '✓' : '✗'}</span>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 16, padding: '12px 14px', background: '#1A2A1A',
            border: `1px solid ${C.success}44`, borderRadius: 10, fontSize: 12, color: '#86EFAC',
          }}>
            ℹ️ Need more access? Contact your admin or manager.
          </div>
        </div>
      </div>
    </Layout>
  )
}
