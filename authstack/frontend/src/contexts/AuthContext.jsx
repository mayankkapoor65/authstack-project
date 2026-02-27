import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '../services/firebase'
import { verifyTokenWithDjango } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)   // Firebase user + extra fields
  const [role, setRole]       = useState(null)   // role from Django/Firestore
  const [loading, setLoading] = useState(true)   // initial auth check

  // Listen to Firebase auth state 
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const token = await firebaseUser.getIdToken(true)
          const { role: r, name } = await verifyTokenWithDjango(token)
          setUser({ ...firebaseUser, displayName: name })
          setRole(r)
        } catch (err) {
          console.error('Token verification failed:', err)
          await signOut(auth)
          setUser(null)
          setRole(null)
        }
      } else {
        setUser(null)
        setRole(null)
      }
      setLoading(false)
    })
    return unsub
  }, [])

  // Login 
  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    const token      = await credential.user.getIdToken()
    const { role: r, name, uid, email: e } = await verifyTokenWithDjango(token)
    setUser({ ...credential.user, displayName: name })
    setRole(r)
    return { uid, email: e, role: r, name }
  }

  // Logout 
  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
