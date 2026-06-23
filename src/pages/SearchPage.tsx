import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Page, Institute } from '../types'
import { StarIcon, LocationIcon, FilterIcon, SearchIcon, BookmarkIcon, CompareIcon } from '../components/Icons'

const FILTERS = ['All', 'JEE', 'NEET', 'UPSC', 'Commerce', 'Foundation']

interface SearchPageProps {
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  initialQuery?: string
  initialCategory?: string
  compareList: (string | number)[]
  toggleCompare: (id: string | number) => void
  savedList: (string | number)[]
  toggleSave: (id: string | number) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  institutes: Institute[]
}

export default function SearchPage({ 
  navigate, 
  initialQuery = '', 
  initialCategory = 'All',
  compareList,
  toggleCompare,
  savedList,
  toggleSave,
  showToast,
  institutes
}: SearchPageProps) {
  const [activeFilter, setActiveFilter] = useState(initialCategory)
  const [query, setQuery] = useState(initialQuery)

  // Sync state if props change (e.g. searching from topbar)
  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  useEffect(() => {
    setActiveFilter(initialCategory)
  }, [initialCategory])

  const filtered = institutes.filter(inst => {
    const filterLower = activeFilter.toLowerCase()
    const matchFilter = activeFilter === 'All' || 
                       inst.subjects.some(s => s.toLowerCase().includes(filterLower)) ||
                       inst.name.toLowerCase().includes(filterLower)
    
    const queryLower = query.toLowerCase()
    const matchQuery = inst.name.toLowerCase().includes(queryLower) || 
                      inst.location.toLowerCase().includes(queryLower) ||
                      inst.subjects.some(s => s.toLowerCase().includes(queryLower))
    
    return matchFilter && matchQuery
  })

  return (
    <>
      <header className="page-header">
        <span className="logo-text">Bridging<span>.academy</span></span>
        <button className="header-btn" id="btn-login-search" onClick={() => navigate('login')}>Login</button>
      </header>

      {/* Search input */}
      <div style={{ padding: '0 20px 12px', background: 'var(--bg-card)' }} className="search-input-outer">
        <div className="search-input-wrap" style={{ border: '1.5px solid var(--gray-200)' }}>
          <SearchIcon />
          <input
            id="input-search"
            type="text"
            placeholder="Search institutes, courses..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                if (query.trim().length > 0 && query.trim().length < 2) {
                  showToast('Please enter at least 2 characters', 'error')
                }
              }
            }}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: 14, fontFamily: 'var(--font)', background: 'transparent' }}
          />
        </div>
      </div>

      {/* Results count */}
      <div className="results-header">
        <h1 className="results-count">
          {filtered.length} Institutes found
          <span>in Selected Area</span>
        </h1>
        <p className="results-sub">Curated premium coaching centers matching your academic goals.</p>
      </div>

      {/* Filter chips */}
      <div className="filter-bar">
        <div className="filter-chip" id="filter-all-icon" style={{ borderColor: 'var(--teal)', color: 'var(--teal)' }}>
          <FilterIcon /> Filters
        </div>
        {FILTERS.map(f => (
          <motion.button
            key={f}
            id={`filter-${f.toLowerCase()}`}
            className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {f}
          </motion.button>
        ))}
      </div>

      {/* Results grid */}
      <motion.div 
        className="results-grid"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((inst, idx) => (
            <motion.div
              layout
              key={inst.id}
              className="result-card"
              id={`result-${inst.id}`}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)', transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
            >
              <div className="result-card-img-wrap">
                <div
                  className="result-card-img-placeholder"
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
                
                <div className="result-card-actions">
                  <button 
                    className={`card-action-btn ${savedList.includes(inst.id) ? 'active' : ''}`}
                    onClick={(e) => { e.stopPropagation(); toggleSave(inst.id); }}
                  >
                    <BookmarkIcon />
                  </button>
                  <button 
                    className={`card-action-btn ${compareList.includes(inst.id) ? 'active' : ''}`}
                    onClick={(e) => { e.stopPropagation(); toggleCompare(inst.id); }}
                  >
                    <CompareIcon />
                  </button>
                </div>

                {inst.badge && (
                  <div className="result-card-badge">
                    <span className={`badge ${inst.badgeColor}`}>{inst.badge}</span>
                  </div>
                )}
                <div className="result-card-rating">
                  <StarIcon /> {inst.rating}
                </div>
              </div>

              <div className="result-card-body">
                <div className="result-card-name" onClick={() => navigate('detail', { institute: inst })}>{inst.name}</div>
                <div className="result-card-location">
                  <LocationIcon /> {inst.location}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                  {inst.subjects.map(s => <span key={s} className="tag">{s}</span>)}
                </div>

                <div className="result-card-info">
                  <div className="result-info-item">
                    <span className="result-info-label">Starting From</span>
                    <span className="result-info-value">{inst.fee} <small>/ yr</small></span>
                  </div>
                  <div className="result-info-item">
                    <span className="result-info-label">Success Rate</span>
                    <span className="result-info-value">{inst.successRate}%</span>
                  </div>
                  <div className="result-info-item">
                    <span className="result-info-label">Reviews</span>
                    <span className="result-info-value">{inst.reviews}</span>
                  </div>
                </div>

                <div className="result-card-footer">
                  <button 
                    className={`btn-compare ${compareList.includes(inst.id) ? 'active' : ''}`} 
                    id={`btn-compare-${inst.id}`} 
                    onClick={() => toggleCompare(inst.id)}
                  >
                    {compareList.includes(inst.id) ? 'Added to Compare' : 'Compare'}
                  </button>
                  <button className="btn-view" id={`btn-view-${inst.id}`} onClick={() => navigate('detail', { institute: inst })}>
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--gray-400)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <p style={{ fontWeight: 600, color: 'var(--gray-600)' }}>No institutes found</p>
          <p style={{ fontSize: 13, marginTop: 4 }}>Try different keywords or filters</p>
        </div>
      )}

      <div style={{ height: 48 }} />
    </>
  )
}
