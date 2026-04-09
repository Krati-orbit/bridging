import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Page } from '../App'

interface LoginPageProps {
  onLogin: (details: any) => void
  navigate: (page: Page) => void
  closeLogin?: () => void
}

export default function LoginPage({ onLogin, navigate, closeLogin }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      alert("Please fill all required fields")
      return
    }
    onLogin(formData)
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
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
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
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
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
                  style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14, background: 'white' }}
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
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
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
