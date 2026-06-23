import React from 'react'
import { motion } from 'framer-motion'
import type { Page, Institute } from '../types'

interface DetailPageProps {
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  institute: Institute
  compareList: (string | number)[]
  toggleCompare: (id: string | number) => void
  savedList: (string | number)[]
  toggleSave: (id: string | number) => void
  handleBookTrial: (e: React.MouseEvent) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
}

const CAMPUS_PICS = ['🏫', '📚', '🔬', '🏆', '💡', '🖥️']

export default function DetailPage({ 
  navigate, 
  institute: inst,
  compareList,
  toggleCompare,
  savedList,
  toggleSave,
  handleBookTrial,
  showToast
}: DetailPageProps) {
  return (
    <>
      {/* Mobile header */}
      <header className="page-header">
        <span className="logo-text">Bridging<span>.academy</span></span>
        <button className="header-btn" id="btn-login-detail" onClick={() => navigate('login')}>Login</button>
      </header>

      {/* Hero Image */}
      <motion.div 
        className="detail-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          style={{
            width: '100%', height: '100%',
            background: inst.imageUrl ? `url(${inst.imageUrl}) center/cover no-repeat` : inst.gradient,
            backgroundPosition: 'center 40%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 72
          }}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          {!inst.imageUrl && inst.emoji}
        </motion.div>
        <div className="detail-hero-overlay" style={{ background: inst.imageUrl ? 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)' : 'transparent' }} />
        <div className="detail-hero-badge">📍 Top Institute · {inst.area}</div>
        <div className="detail-hero-actions">
          <button className="detail-action-btn" id="btn-back" onClick={() => navigate('search')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="18" height="18">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </button>
          <button className="detail-action-btn" id="btn-share" onClick={() => showToast('Share feature coming soon!', 'info')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="18" height="18">
              <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
              <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>
            </svg>
          </button>
          <button 
            className={`detail-action-btn ${savedList.includes(inst.id) ? 'active' : ''}`} 
            id="btn-bookmark" 
            onClick={() => toggleSave(inst.id)}
          >
            <svg viewBox="0 0 24 24" fill={savedList.includes(inst.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="18" height="18">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
        <motion.div 
          className="detail-hero-info"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="detail-hero-name">{inst.name}</div>
          <div className="detail-hero-meta">
            <span>⭐ {inst.rating} ({inst.reviews} reviews)</span>
            <span>·</span>
            <span>📍 {inst.location}</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Quick stats strip */}
      <div className="detail-stats-strip">
        {[
          { label: 'Starting Fee', value: inst.fee },
          { label: 'Success Rate', value: `${inst.successRate}%` },
          { label: 'Experience', value: `${inst.yearsAvg}+ Yrs` },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center', padding: '14px 8px' }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--gray-900)' }}>{s.value}</div>
            <div style={{ fontSize: 10, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Two-column layout on desktop */}
      <div className="detail-layout">
        {/* LEFT / main column */}
        <div>
          {/* Campus Life */}
          <div style={{ padding: '20px 0 0 20px' }} className="campus-section-head">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 20, marginBottom: 12 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-900)' }}>Campus Life</span>
              <span style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 600, cursor: 'pointer' }}>View All →</span>
            </div>
          </div>
          <div className="campus-scroll">
            {CAMPUS_PICS.map((emoji, i) => (
              <motion.div 
                key={i} 
                className="campus-pic" 
                id={`campus-pic-${i}`}
                style={{ background: i % 2 === 0 ? inst.gradient : 'linear-gradient(135deg,#1e293b,#0f172a)' }}
                whileHover={{ scale: 1.05, rotate: 1 }}
              >
                {emoji}
              </motion.div>
            ))}
          </div>

          {/* Overview */}
          <div className="detail-section">
            <div className="detail-section-title">Institute Overview</div>
            <div className="overview-card">{inst.overview}</div>
            <div className="address-card" id="card-address">
              <div className="address-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style={{ color: 'var(--teal)' }}>
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div>
                <div className="address-label">Campus Address</div>
                <div className="address-value">{inst.location}, Delhi - 110001</div>
              </div>
            </div>
            <div className="address-card" id="card-contact">
              <div className="address-icon" style={{ background: '#ede9fe' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style={{ color: '#7c3aed' }}>
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <div className="address-label">Contact Centre</div>
                <div className="address-value">+91 98765 43210 · info@institute.edu</div>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div className="detail-section" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div className="detail-section-title" style={{ margin: 0 }}>Available Programs</div>
              <span style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 600, cursor: 'pointer' }}>View Schedule</span>
            </div>
            <motion.div 
              className="programs-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
            >
              {inst.programs.map((prog, i) => (
                <motion.div 
                  key={i} 
                  className="program-card" 
                  id={`program-${i}`}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ x: 5, backgroundColor: 'var(--gray-50)' }}
                >
                  <div className="program-card-top">
                    <div className="program-name">{prog.name}</div>
                    {prog.badge && (
                      <span className={`badge ${i === 0 ? 'badge-teal' : i === 1 ? 'badge-purple' : 'badge-orange'}`}>
                        {prog.badge}
                      </span>
                    )}
                  </div>
                  <p className="program-desc">{prog.desc}</p>
                  <div className="program-meta">
                    <div className="program-duration">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="13" height="13">
                        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                      </svg>
                      {prog.duration}
                    </div>
                    <button className={`program-btn ${prog.btnColor}`} id={`btn-prog-${i}`} onClick={handleBookTrial}>
                      {prog.btnColor === 'teal' ? 'Acquire Trial' : 'Secure Draft'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Faculty */}
          <div className="detail-section" style={{ marginTop: 20 }}>
            <div className="detail-section-title">Distinguished Faculty</div>
            <div className="faculty-grid">
              {inst.faculty.map((f, i) => (
                <div key={i} className="faculty-card" id={`faculty-${i}`}>
                  <div className="faculty-avatar">{f.initials}</div>
                  <div>
                    <div className="faculty-name">{f.name}</div>
                    <div className="faculty-role">{f.role}</div>
                    <div className="faculty-exp">⭐ {f.exp} Experience</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-btn" id="btn-view-all-faculty" onClick={() => showToast('Showing all faculty...', 'info')}>View All Faculty →</button>
          </div>

          {/* Map */}
          <div style={{ padding: '20px 20px 0', fontSize: 15, fontWeight: 700, color: 'var(--gray-900)' }}>Location</div>
          <div style={{ padding: '12px 20px 0' }} className="map-wrap">
            <div className="map-placeholder" id="map-view">
              <div style={{ fontSize: 36 }}>📍</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-600)' }}>{inst.location}</div>
              <div style={{ display: 'flex', gap: 8, padding: '8px 14px', borderRadius: '50px', background: 'var(--teal)', color: 'white', fontSize: 12, fontWeight: 600, alignItems: 'center', position: 'relative', cursor: 'pointer' }}
                onClick={() => showToast('Map navigation feature coming soon!', 'info')}>
                🗺 Get Directions
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT / sidebar on desktop */}
        <div className="detail-sidebar-col">
          <div className="detail-apply-bar">
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--teal)' }}>{inst.fee}</div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Starting fee per year</div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {inst.subjects.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <button 
                className={`btn-outline ${compareList.includes(inst.id) ? 'active' : ''}`} 
                style={{ flex: 1 }} 
                id="btn-detail-compare" 
                onClick={() => toggleCompare(inst.id)}
              >
                {compareList.includes(inst.id) ? 'Compare (Added)' : 'Compare'}
              </button>
              <button 
                className="apply-btn" 
                style={{ flex: 2 }} 
                id="btn-detail-apply" 
                onClick={handleBookTrial}
              >
                Apply for Trial
              </button>
            </div>
            <div style={{ display: 'flex', gap: 16, padding: '12px 0', borderTop: '1px solid var(--gray-100)' }}>
              {[
                { val: `${inst.successRate}%`, lbl: 'Success Rate' },
                { val: `${inst.students}`, lbl: 'Students' },
                { val: `${inst.reviews}`, lbl: 'Reviews' },
              ].map(s => (
                <div key={s.lbl} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-only apply bar */}
      <div style={{ display: 'flex', gap: 10, padding: '16px 20px 20px', background: 'var(--bg-card)', borderTop: '1px solid var(--gray-100)', marginTop: 16 }}
        className="mobile-apply-bar">
        <button 
          className={`btn-outline ${compareList.includes(inst.id) ? 'active' : ''}`} 
          style={{ flex: 1 }} 
          id="btn-mobile-compare" 
          onClick={() => toggleCompare(inst.id)}
        >
          {compareList.includes(inst.id) ? 'Added' : 'Compare'}
        </button>
        <button 
          className="apply-btn" 
          style={{ flex: 2 }} 
          id="btn-mobile-apply" 
          onClick={handleBookTrial}
        >
          Apply for Trial
        </button>
      </div>
      <div style={{ height: 8 }} />
    </>
  )
}
