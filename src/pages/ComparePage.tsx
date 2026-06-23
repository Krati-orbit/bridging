import { motion } from 'framer-motion'
import type { Page, Institute } from '../types'
import { StarIcon, LocationIcon, PlusIcon } from '../components/Icons'

interface ComparePageProps {
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  compareList: (string | number)[]
  toggleCompare: (id: string | number) => void
  handleBookTrial: (e: React.MouseEvent) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  institutes: Institute[]
}

export default function ComparePage({ 
  navigate, 
  compareList, 
  toggleCompare, 
  handleBookTrial,
  showToast,
  institutes
}: ComparePageProps) {
  const visible = institutes.filter(inst => compareList.includes(inst.id))

  return (
    <>
      {/* Header */}
      <header className="page-header">
        <span className="logo-text">Bridging<span>.academy</span></span>
        <button className="header-btn" id="btn-login-compare" onClick={() => navigate('login')}>Login</button>
      </header>

      {/* Hero banner */}
      <motion.div 
        className="compare-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="compare-hero-title">
          Compare <em>Excellence.</em>
        </h1>
        <p className="compare-hero-sub">
          We help you evaluate the best options to find the ideal fit for your academic goals.
        </p>
        <motion.button 
          className="add-institute-btn" 
          id="btn-add-institute" 
          onClick={() => navigate('search')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <PlusIcon /> Add Institute
        </motion.button>
      </motion.div>

      {/* Compare cards */}
      <motion.div 
        className="compare-card-wrap"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
          }
        }}
      >
        {visible.map((inst) => (
          <motion.div 
            key={inst.id} 
            className="compare-card" 
            id={`compare-card-${inst.id}`}
            variants={{
              hidden: { opacity: 0, scale: 0.9, y: 30 },
              visible: { opacity: 1, scale: 1, y: 0 }
            }}
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
          >
            {/* Image */}
            <div className="compare-card-img-wrap">
              <div
                className="compare-card-img-placeholder"
                style={{ 
                  background: inst.imageUrl ? `url(${inst.imageUrl}) center/cover no-repeat` : inst.gradient,
                  overflow: 'hidden'
                }}
              >
                {!inst.imageUrl && (
                  <motion.span 
                    style={{ fontSize: 56 }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    {inst.emoji}
                  </motion.span>
                )}
              </div>
              {inst.badge && (
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                  <span className={`badge ${inst.badgeColor}`}>{inst.badge}</span>
                </div>
              )}
              <div style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(0,0,0,0.6)', color: 'white',
                padding: '4px 9px', borderRadius: '50px',
                fontSize: 12, fontWeight: 600, display: 'flex',
                alignItems: 'center', gap: 4, backdropFilter: 'blur(4px)'
              }}>
                <StarIcon /> {inst.rating}
              </div>
            </div>

            {/* Body */}
            <div className="compare-card-body">
              <div className="compare-card-header">
                <div className="compare-card-name">{inst.name}</div>
                <div className="compare-card-loc">
                  <LocationIcon /> {inst.location}
                </div>
              </div>

              {/* Stats grid */}
              <div className="compare-stats">
                <div className="compare-stat">
                  <span className="compare-stat-value">{inst.fee}</span>
                  <span className="compare-stat-label">Fee / Year</span>
                </div>
                <div className="compare-stat">
                  <span className="compare-stat-value">{inst.yearsAvg}+</span>
                  <span className="compare-stat-label">Yrs Avg.</span>
                </div>
                <div className="compare-stat">
                  <span className="compare-stat-value">{inst.students}</span>
                  <span className="compare-stat-label">Students</span>
                </div>
              </div>

              {/* Subject tags */}
              <div className="subjects-row">
                {inst.subjects.map(s => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>

              {/* Success rate */}
              <div className="success-section">
                <div className="success-label">
                  <span>Success Rate</span>
                  <span className="success-pct">{inst.successRate}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${inst.successRate}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <button
                  className="btn-outline"
                  style={{ flex: 1, padding: '9px', fontSize: 13 }}
                  id={`btn-cmp-view-${inst.id}`}
                  onClick={() => navigate('detail', { institute: inst })}
                >
                  View Details
                </button>
                <button
                  className="apply-btn"
                  style={{ flex: 1 }}
                  id={`btn-apply-${inst.id}`}
                  onClick={handleBookTrial}
                >
                  Apply for Trial
                </button>
              </div>

              {/* Remove from compare */}
              <button
                onClick={() => toggleCompare(inst.id)}
                style={{
                  width: '100%', padding: '8px', border: 'none',
                  background: 'transparent', color: 'var(--gray-400)',
                  fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)'
                }}
                id={`btn-remove-${inst.id}`}
              >
                ✕ Remove from compare
              </button>
            </div>
          </motion.div>
        ))}

        {visible.length === 0 && (
          <motion.div 
            style={{ textAlign: 'center', padding: '48px 0', color: 'var(--gray-400)', width: '100%', gridColumn: '1 / -1' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
            <p style={{ fontWeight: 600, color: 'var(--gray-600)' }}>No institutes to compare</p>
            <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('search')}>
              Browse Institutes
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Expert CTA */}
      <div className="compare-expert-cta">
        <div className="cmp-expert-title">Need expert advice for your academic future?</div>
        <p className="cmp-expert-desc">
          Our counselors provide personalized guidance to match your profile with the best institutes. Fully one-on-one and free to start.
        </p>
        <button
          className="cta-btn"
          id="btn-talk-counselor"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => showToast('Connecting to a counselor...', 'info')}
        >
          🎯 Talk to a Free Counselor
        </button>
      </div>
    </>
  )
}
