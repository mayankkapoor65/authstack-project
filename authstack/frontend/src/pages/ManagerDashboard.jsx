import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import { useAuth } from '../contexts/AuthContext'

const C = { card: '#151E2D', border: '#1E2D45', accent: '#3B82F6', success: '#10B981', warning: '#F59E0B', danger: '#EF4444', muted: '#64748B', text: '#F1F5F9', surface: '#111827' }

const STATS = [
  { icon: '👤', label: 'Team Members',     value: '24',      delta: '+2 joined this week' },
  { icon: '📁', label: 'Active Projects',  value: '8',       delta: '3 due soon' },
  { icon: '✅', label: 'Tasks Completed',  value: '156',     delta: '↑ +18% this sprint' },
  { icon: '🏆', label: 'Team Score',       value: '94/100',  delta: 'Excellent performance' },
]

const TEAM = [
  { name: 'James Liu',    role: 'Developer', tasks: 12, status: 'On Track' },
  { name: 'Maya Roy',     role: 'Designer',  tasks: 8,  status: 'On Track' },
  { name: 'Tom Singh',    role: 'QA',        tasks: 15, status: 'At Risk' },
  { name: 'Anna Park',    role: 'DevOps',    tasks: 6,  status: 'On Track' },
]

const PROJECTS = [
  { name: 'AuthStack MVP',  progress: 85, due: 'Mar 1',  status: 'On Track' },
  { name: 'Dashboard V2',   progress: 60, due: 'Mar 15', status: 'At Risk' },
  { name: 'API Migration',  progress: 40, due: 'Apr 1',  status: 'On Track' },
]

const PERMS = [
  { label: 'View Dashboard',  has: true },
  { label: 'Edit Records',    has: true },
  { label: 'Manage Team',     has: true },
  { label: 'System Settings', has: false },
  { label: 'User Management', has: false },
  { label: 'Delete Records',  has: false },
]

export default function ManagerDashboard() {
  const { user } = useAuth()

  return (
    <Layout>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0 }}>
          Hello, {user?.displayName || 'Manager'} 👋
        </h2>
        <p style={{ color: C.muted, fontSize: 14, marginTop: 6 }}>Team overview · Manager access level</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
        {STATS.map((s, i) => <StatCard key={i} {...s} delay={i * 80} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Team */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${C.border}` }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: C.text }}>Team Members</h3>
          </div>
          {TEAM.map((m, i) => (
            <div key={i} style={{
              padding: '14px 24px', borderTop: i > 0 ? `1px solid ${C.border}` : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #059669, #3B82F6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
                }}>{m.name[0]}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{m.role} · {m.tasks} tasks</div>
                </div>
              </div>
              <span style={{ fontSize: 11, color: m.status === 'On Track' ? C.success : C.warning, fontWeight: 500 }}>
                {m.status === 'On Track' ? '● ' : '⚠ '}{m.status}
              </span>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${C.border}` }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: C.text }}>Projects</h3>
          </div>
          <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {PROJECTS.map((p, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{p.name}</span>
                  <span style={{ fontSize: 11, color: C.muted }}>Due {p.due}</span>
                </div>
                <div style={{ height: 6, background: C.surface, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3, transition: 'width 0.6s ease',
                    width: `${p.progress}%`,
                    background: p.status === 'At Risk'
                      ? 'linear-gradient(90deg, #F59E0B, #EF4444)'
                      : 'linear-gradient(90deg, #3B82F6, #10B981)',
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: C.muted }}>{p.progress}% complete</span>
                  <span style={{ fontSize: 11, color: p.status === 'At Risk' ? C.warning : C.success }}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Permissions */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24 }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: C.text }}>Manager Permissions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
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
    </Layout>
  )
}
