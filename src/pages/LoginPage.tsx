import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Page } from '../types'
import { auth, googleProvider } from '../firebase'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup,
  updateProfile
} from 'firebase/auth'
import { createUserProfile } from '../lib/dataService'

interface LoginPageProps {
  navigate: (page: Page) => void
  closeLogin?: () => void
}

export default function LoginPage({ navigate, closeLogin }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setError("Please fill all required fields")
      return
    }

    setLoading(true)
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, formData.email, formData.password)
        localStorage.setItem('bridging_user_role', formData.role)
        if (closeLogin) closeLogin()
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password)
        await updateProfile(userCredential.user, { displayName: formData.name })
        
        // Connect to Backend: Create user profile in Firestore
        await createUserProfile(userCredential.user.uid, {
          name: formData.name,
          email: formData.email,
          role: formData.role
        })
        
        localStorage.setItem('bridging_user_role', formData.role)
        if (closeLogin) closeLogin()
      }
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'An error occurred during authentication')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      await signInWithPopup(auth, googleProvider)
      localStorage.setItem('bridging_user_role', 'student') // Default role for Google login
      if (closeLogin) closeLogin()
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'Google sign-in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="login-modal-overlay" 
      style={{ 
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: 'rgba(15, 23, 42, 0.4)',
        backdropFilter: 'blur(12px)',
        padding: '20px',
        zIndex: 9999
      }} 
      onClick={closeLogin}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        style={{
          background: 'var(--white)',
          padding: '32px 40px',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05)',
          width: '100%',
          maxWidth: '420px',
          position: 'relative',
        }} 
        onClick={e => e.stopPropagation()}
      >
        
        {closeLogin && (
          <motion.button 
            whileHover={{ scale: 1.1, backgroundColor: 'var(--gray-200)' }}
            whileTap={{ scale: 0.9 }}
            onClick={closeLogin}
            style={{
               position: 'absolute', top: 16, right: 16, width: 32, height: 32, 
               borderRadius: '50%', border: 'none', background: 'var(--gray-100)', 
               cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
               color: 'var(--gray-500)', fontSize: 18
            }}
          >
            ✕
          </motion.button>
        )}

        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--gray-900)' }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p style={{ color: 'var(--gray-500)', fontSize: 13, marginTop: 8 }}>
            {isLogin ? 'Login to access full features' : 'Join thousands of students on Bridging.academy'}
          </p>
        </div>

        {error && (
          <div style={{ padding: '12px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', fontSize: 13, marginBottom: 16, textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="form-group"
              >
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6, display: 'block' }}>Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
                />
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="form-group">
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6, display: 'block' }}>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="you@example.com" 
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '12px', border: '1px solid var(--border-main)', borderRadius: '8px', fontSize: 14, background: 'var(--bg-card)', color: 'var(--text-main)' }}
            />
          </div>

          <div className="form-group">
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6, display: 'block' }}>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              style={{ width: '100%', padding: '12px', border: '1px solid var(--border-main)', borderRadius: '8px', fontSize: 14, background: 'var(--bg-card)', color: 'var(--text-main)' }}
            />
          </div>

          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="form-group"
              >
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6, display: 'block' }}>I am a...</label>
                <select 
                  name="role" 
                  value={formData.role} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-main)', borderRadius: '8px', fontSize: 14, background: 'var(--bg-card)', color: 'var(--text-main)' }}
                >
                  <option value="student">Student / Parent</option>
                  <option value="institute">Coaching Institute</option>
                </select>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button 
            whileHover={{ scale: 1.02, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="btn-primary" 
            disabled={loading}
            style={{ width: '100%', padding: '14px', marginTop: '10px', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
          </motion.button>

          <div style={{ display: 'flex', alignItems: 'center', margin: '12px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-main)' }}></div>
            <span style={{ padding: '0 12px', fontSize: 12, color: 'var(--gray-400)' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-main)' }}></div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02, translateY: -1 }}
            whileTap={{ scale: 0.98 }}
            type="button" 
            onClick={handleGoogleLogin}
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: 12, 
              background: 'var(--white)',
              border: '1px solid var(--border-main)',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--gray-700)'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.963L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </motion.button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--gray-600)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'none', border: 'none', color: 'var(--teal)', fontWeight: 600, cursor: 'pointer' }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: 16 }}>
            <button 
                type="button" 
                onClick={() => {
                  if (closeLogin) closeLogin()
                  navigate('landing')
                }}
                style={{ background: 'none', border: 'none', color: 'var(--gray-500)', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}
            >
                Return to Home
            </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
