import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const C = {
  bg: '#0A0F1E', surface: '#111827', card: '#151E2D',
  border: '#1E2D45', accent: '#3B82F6', success: '#10B981',
  danger: '#EF4444', text: '#F1F5F9', muted: '#64748B',
}

function StepRow({ icon, label, state }) {
  // state: 'waiting' | 'active' | 'done'
  const borderColor = state === 'active' ? C.accent : state === 'done' ? C.success : C.border
  const emoji = state === 'done' ? '✅' : state === 'active' ? '⏳' : '⬜'
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
      background: '#1E293B', borderRadius: 10,
      border: `1px solid ${borderColor}`,
      opacity: state === 'waiting' ? 0.4 : 1, transition: 'all 0.3s',
    }}>
      <span style={{ fontSize: 16 }}>{emoji}</span>
      <span style={{ fontSize: 13, color: state === 'done' ? C.success : C.text }}>
        {icon} {label}
      </span>
    </div>
  )
}

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [step, setStep]         = useState('idle') // idle|firebase|django|done
  const { login } = useAuth()
  const navigate  = useNavigate()

  const ROLE_ROUTES = { admin: '/dashboard/admin', manager: '/dashboard/manager', viewer: '/dashboard/viewer' }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setStep('firebase')

    login(email, password)
      .then(({ role }) => {
        setStep('django')
        setTimeout(() => {
          setStep('done')
          setTimeout(() => navigate(ROLE_ROUTES[role] || '/login'), 500)
        }, 600)
      })
      .catch((err) => {
        console.error(err)
        setError('Invalid email or password. Check credentials and try again.')
        setStep('idle')
      })
  }

  const isLoading = step !== 'idle'

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: `radial-gradient(ellipse at 30% 20%, #0D2137 0%, ${C.bg} 60%)`,
      padding: 20, fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Grid background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${C.border}22 1px, transparent 1px),
                          linear-gradient(90deg, ${C.border}22 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 60, height: 60, borderRadius: 16, marginBottom: 14,
            background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
            boxShadow: '0 0 40px #3B82F644',
          }}>
            <span style={{ fontSize: 26 }}>🔐</span>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.5px', color: C.text }}>AuthStack</h1>
          <p style={{ color: C.muted, fontSize: 13, marginTop: 6 }}>React · Firebase · Django · RBAC</p>
        </div>

        {/* Card */}
        <div style={{
          background: C.card, border: `1px solid ${C.border}`,
          borderRadius: 20, padding: 32, boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        }}>

          {isLoading ? (
            /* ── Auth flow animation ── */
            <div style={{ padding: '24px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  border: `3px solid ${C.border}`, borderTop: `3px solid ${C.accent}`,
                  animation: 'spin 0.8s linear infinite',
                }} />
              </div>
              <p style={{ textAlign: 'center', color: C.muted, fontSize: 13, marginBottom: 16 }}>
                {step === 'firebase' && 'Authenticating with Firebase…'}
                {step === 'django'   && 'Django verifying token & fetching role…'}
                {step === 'done'     && 'Done! Redirecting to dashboard…'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <StepRow icon="🔥" label="Firebase Auth — Validating credentials"
                  state={step === 'firebase' ? 'active' : step === 'django' || step === 'done' ? 'done' : 'waiting'} />
                <StepRow icon="🐍" label="Django API — Verifying token & role"
                  state={step === 'django' ? 'active' : step === 'done' ? 'done' : 'waiting'} />
              </div>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : (
            /* ── Login form ── */
            <>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24, color: C.text }}>Sign in to your account</h2>

              {error && (
                <div style={{
                  background: '#2D1515', border: `1px solid ${C.danger}55`, borderRadius: 10,
                  padding: '11px 14px', marginBottom: 20, fontSize: 13, color: '#FCA5A5',
                }}>
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Email address', key: 'email', type: 'email', value: email, set: setEmail, placeholder: 'admin@yourcompany.com' },
                  { label: 'Password',      key: 'pass',  type: 'password', value: password, set: setPassword, placeholder: '••••••••' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ fontSize: 13, color: C.muted, display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input
                      type={f.type} value={f.value} placeholder={f.placeholder} required
                      onChange={e => f.set(e.target.value)}
                      style={{
                        width: '100%', padding: '11px 14px', borderRadius: 10, fontSize: 14,
                        background: C.surface, border: `1px solid ${C.border}`,
                        color: C.text, outline: 'none', boxSizing: 'border-box', transition: 'border 0.2s',
                      }}
                      onFocus={e  => e.target.style.borderColor = C.accent}
                      onBlur={e   => e.target.style.borderColor = C.border}
                    />
                  </div>
                ))}

                <button type="submit" style={{
                  marginTop: 4, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                  color: '#fff', fontSize: 15, fontWeight: 600,
                  boxShadow: '0 4px 20px #3B82F644', transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => e.target.style.opacity = '0.88'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                >
                  Sign In →
                </button>
              </form>
            </>
          )}
        </div>

        {/* Stack badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
          {['⚛️ React 18', '🔥 Firebase Auth', '🐍 Django 5', '🗄️ Firestore', '🔒 JWT'].map(t => (
            <span key={t} style={{
              padding: '4px 10px', borderRadius: 20, fontSize: 11,
              background: C.card, border: `1px solid ${C.border}`, color: C.muted,
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
