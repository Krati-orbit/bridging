import React, { useState } from 'react'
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
    // Simplified validation (in real app, use auth service)
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      alert("Please fill all required fields")
      return
    }
    onLogin(formData)
  }

  return (
    <div className="login-modal-overlay" style={{ 
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(12px)',
      padding: '20px',
      zIndex: 9999
    }} onClick={closeLogin}>
      <div style={{
        background: 'var(--white)',
        padding: '32px 40px',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05)',
        width: '100%',
        maxWidth: '420px',
        position: 'relative',
        animation: 'modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }} onClick={e => e.stopPropagation()}>
        
        {closeLogin && (
          <button 
            onClick={closeLogin}
            style={{
               position: 'absolute', top: 16, right: 16, width: 32, height: 32, 
               borderRadius: '50%', border: 'none', background: 'var(--gray-100)', 
               cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
               color: 'var(--gray-500)', fontSize: 18
            }}
          >
            ✕
          </button>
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
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="John Doe" 
                value={formData.name}
                onChange={handleChange}
                style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              />
            </div>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="you@example.com" 
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>I am a...</label>
              <select 
                name="role" 
                value={formData.role} 
                onChange={handleChange}
                style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              >
                <option value="student">Student / Parent</option>
                <option value="institute">Coaching Institute</option>
              </select>
            </div>
          )}

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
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
      </div>
      <style>{`
        @keyframes modalSlideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
      `}</style>
    </div>
  )
}
