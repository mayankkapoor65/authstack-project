import { useState, useEffect } from 'react'

const C = { card: '#151E2D', border: '#1E2D45', accent: '#3B82F6', success: '#10B981', muted: '#64748B', text: '#F1F5F9' }

export default function StatCard({ icon, label, value, delta, delay = 0 }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { const t = setTimeout(() => setVisible(true), delay); return () => clearTimeout(t) }, [delay])

  return (
    <div style={{
      background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24,
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease, border-color 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{ fontSize: 26, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: C.text, letterSpacing: '-0.5px' }}>{value}</div>
      <div style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>{label}</div>
      <div style={{ color: C.success, fontSize: 12, marginTop: 8, fontWeight: 500 }}>{delta}</div>
    </div>
  )
}
