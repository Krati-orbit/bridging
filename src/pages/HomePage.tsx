import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Page, Institute } from '../types'
import { StarIcon, LocationIcon, SearchIcon, MapIcon } from '../components/Icons'

const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M8 12.5l3 3 5-6"></path>
  </svg>
)

const BookIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
  </svg>
)

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
  </svg>
)

const CATEGORIES = [
  { emoji: '🔬', name: 'Science', color: '#dcfce7' },
  { emoji: '⚕️', name: 'Medical', color: '#fce7f3' },
  { emoji: '📐', name: 'Maths', color: '#ede9fe' },
  { emoji: '💼', name: 'Commerce', color: '#fff7ed' },
  { emoji: '🏛️', name: 'UPSC', color: '#e0f2fe' },
  { emoji: '⚙️', name: 'IIT-JEE', color: '#fef9c3' },
  { emoji: '💻', name: 'Coding', color: '#f0fdf4' },
  { emoji: '📖', name: 'Language', color: '#fdf4ff' },
]

interface HomePageProps {
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  institutes: Institute[]
}

export default function HomePage({ navigate, showToast, institutes }: HomePageProps) {
  const [activeCat, setActiveCat] = useState<number | null>(null)
  const [searchVal, setSearchVal] = useState('')
  const [locationVal, setLocationVal] = useState('')
  const [showMap, setShowMap] = useState(false)

  const handleSearch = () => {
    const val = locationVal.trim()
    
    if (!val) {
      showToast('Please enter a location', 'error')
      return
    }

    // Check if it looks like a pin code (entirely numeric)
    if (/^\d+$/.test(val)) {
      if (val.length !== 6) {
        showToast('Pin code must be exactly 6 digits', 'error')
        return
      }
    } else {
      // General location name validation
      if (val.length < 3) {
        showToast('Please enter at least 3 characters for location', 'error')
        return
      }
    }

    navigate('search', { query: searchVal })
  }

  return (
    <>
      {/* Mobile-only header */}
      <header className="page-header">
        <span className="logo-text">Bridging<span>.academy</span></span>
        <button className="header-btn" id="btn-login" onClick={() => navigate('login')}>Login</button>
      </header>

      {/* Hero */}
      {/* Hero */}
      <div className="home-hero">
        <div className="hero-inner">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-badge">
              <span className="dot"></span> Trusted by 10,000+ Students
            </div>
            <h1 className="hero-title">
              Find Best <span className="text-highlight">Coaching,</span><br/>
              Anywhere
            </h1>
            <p className="hero-subtitle">
              Fast, reliable mentor discovery and institute matching. From initial counseling to your final selection, we connect you to top educators.
            </p>
            
            <div className="hero-cta-group" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button className="btn-primary" onClick={() => navigate('search')} style={{ background: 'var(--primary)', boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)', padding: '16px 32px' }}>
                Find Institutes &rarr;
              </button>
              <button className="btn-outline" onClick={() => {
                document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })
              }} style={{ borderColor: 'var(--white)', color: 'var(--white)', padding: '16px 32px' }}>
                Explore Subjects
              </button>
            </div>

            <div className="hero-features">
              <span><CheckCircleIcon /> Verified Institutes</span>
              <span><CheckCircleIcon /> Free Counseling</span>
              <span><CheckCircleIcon /> 24/7 Support</span>
            </div>
          </motion.div>

          <motion.div 
            className="hero-search-col"
            initial={{ opacity: 0, scale: 0.95, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="search-card">
              <div className="search-card-notification">
                <div className="notification-icon"><CheckCircleIcon /></div>
                <div>
                  <div className="notif-title">Top Rated</div>
                  <div className="notif-time">5 mins ago</div>
                </div>
              </div>
              <h3 className="search-card-title">Find Your Coaching</h3>
              <p className="search-card-desc">Enter course and location to get best results</p>
              
              <div className="search-input-dark">
                <SearchIcon />
                <input
                  id="input-course"
                  type="text"
                  placeholder="Enter course (e.g., JEE, NEET)"
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                />
              </div>
              <div className="search-input-dark" style={{ position: 'relative' }}>
                <LocationIcon />
                <input 
                  id="input-location" 
                  type="text" 
                  placeholder="Your location or pin" 
                  value={locationVal}
                  onChange={e => setLocationVal(e.target.value)}
                  style={{ paddingRight: '40px' }}
                />
                <button 
                  className="map-open-btn" 
                  onClick={() => setShowMap(true)}
                  title="Choose on map"
                  style={{
                    position: 'absolute',
                    right: '6px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: 'none',
                    padding: '6px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <MapIcon />
                </button>
              </div>
              <button
                className="btn-primary"
                id="btn-search"
                onClick={handleSearch}
                style={{ width: '100%', padding: '16px', background: 'var(--primary)' }}
              >
                Search Institutes
              </button>
              
              <div className="search-card-footer">
                <span><BookIcon /> JEE</span>
                <span><BookIcon /> NEET</span>
                <span><TrophyIcon /> UPSC</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-value">500+</div>
            <div className="stat-label">Institutes</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">150K+</div>
            <div className="stat-label">Students</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">98.5%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="section" style={{ marginTop: 8 }}>
        <p className="section-title">Popular Categories</p>
        <p className="section-sub">Focused on your career goals</p>
        <motion.div 
          className="categories-grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
        >
          {CATEGORIES.map((cat, i) => (
            <motion.div
              layout
              key={i}
              id={`cat-${cat.name.toLowerCase()}`}
              className={`category-item ${activeCat === i ? 'active' : ''}`}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 10, filter: 'blur(5px)' },
                visible: { 
                  opacity: 1, 
                  scale: 1, 
                  y: 0, 
                  filter: 'blur(0px)',
                  transition: { type: 'spring', stiffness: 300, damping: 24 }
                }
              }}
              whileHover={{ scale: 1.05, y: -4, boxShadow: '0 8px 20px rgba(13,148,136,0.15)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { 
                setActiveCat(i); 
                navigate('search', { category: cat.name }) 
              }}
            >
              <div className="category-icon" style={{ background: cat.color }}>{cat.emoji}</div>
              <span className="category-name">{cat.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Featured Institutes */}
      <div className="section" style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <p className="section-title">Featured Institutes</p>
          <span
            className="badge badge-outline"
            style={{ cursor: 'pointer', borderColor: 'var(--primary)', color: 'var(--primary)' }}
            onClick={() => navigate('search')}
          >
            View All
          </span>
        </div>
        <p className="section-sub" style={{ color: 'var(--text-muted)' }}>Excellence and results you can trust</p>

        <motion.div 
          className="institutes-grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {institutes.map(inst => (
            <motion.div
              layout
              key={inst.id}
              className="institute-card"
              id={`featured-${inst.id}`}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95, filter: 'blur(8px)' },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1, 
                  filter: 'blur(0px)',
                  transition: { type: 'spring', stiffness: 260, damping: 20 }
                }
              }}
              onClick={() => navigate('detail', { institute: inst })}
            >
              <div
                className="institute-card-img-placeholder"
                style={{ 
                  background: inst.imageUrl ? `url(${inst.imageUrl}) center/cover no-repeat` : inst.gradient,
                  overflow: 'hidden'
                }}
              >
                {!inst.imageUrl && (
                  <motion.span 
                    style={{ fontSize: 52 }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    {inst.emoji}
                  </motion.span>
                )}
              </div>
              <div className="institute-card-body">
                <div className="institute-card-top">
                  <div>
                    <div className={`badge ${inst.badgeColor || 'badge-teal'}`} style={{ marginBottom: 6 }}>
                      {inst.badge}
                    </div>
                    <div className="institute-card-name">{inst.name}</div>
                  </div>
                  <div className="rating">
                    <StarIcon />{inst.rating}
                  </div>
                </div>

                <div className="institute-card-meta">
                  <LocationIcon />{inst.location}
                </div>

                <div className="institute-card-tags">
                  {inst.subjects.map(s => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>

                <div className="institute-card-footer">
                  <div className="institute-fee">{inst.fee} <small>/ year</small></div>
                  <button
                    className="btn-primary"
                    style={{ padding: '8px 16px', fontSize: 13 }}
                    onClick={e => { e.stopPropagation(); navigate('detail', { institute: inst }) }}
                    id={`btn-view-${inst.id}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Banner */}
      <div className="cta-banner">
        <div className="cta-banner-text">
          <div className="cta-title">Can't find the right fit? Let us help you.</div>
          <p className="cta-desc">
            Our experts will find the best coaching institutes near you based on your preferences and budget.
          </p>
        </div>
        <button className="cta-btn" id="btn-free-consult" onClick={() => showToast('Connecting to a counselor...', 'info')}>
          ✨ Get Free Consultation
        </button>
      </div>

      {/* Weekly Tips */}
      <div className="tips-section">
        <div className="tips-header">
          <span className="tips-title">📰 Weekly Rankar Tips</span>
        </div>
        <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 12, lineHeight: 1.6 }}>
          Subscribe to our newsletter for curated institute tips and score reports.
        </p>
        <div className="tips-body">
          {[
            'Compare batch sizes before enrolling — smaller is better for attention.',
            'Always check past year result data before paying fees.',
            'Ask for a free demo class before committing.',
          ].map((tip, i) => (
            <div key={i} className="tip-item">
              <div className="tip-num">{i + 1}</div>
              <span>{tip}</span>
            </div>
          ))}
        </div>
        <div className="email-subscribe">
          <input id="input-email" type="email" placeholder="Email address" />
          <button id="btn-subscribe" onClick={() => showToast('Subscribed successfully!', 'success')}>Join</button>
        </div>
      </div>

      {/* Map Modal */}
      {showMap && (
        <div className="modal-overlay" onClick={() => setShowMap(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: 0, maxWidth: 600 }}>
            <div className="modal-header" style={{ padding: '20px 20px 16px' }}>
              <h3>Select Location on Map</h3>
              <button className="modal-close" onClick={() => setShowMap(false)}>✕</button>
            </div>
            
            <div className="map-container" style={{ width: '100%', height: '350px', background: '#e5e7eb', position: 'relative' }}>
              <iframe 
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.10%2C28.50%2C77.30%2C28.70&layer=mapnik"
                allowFullScreen
              ></iframe>
              <div 
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                  color: 'var(--orange)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))'
                }}
              >
                <LocationIcon />
              </div>
            </div>

            <div className="modal-body" style={{ padding: '20px' }}>
              <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 16 }}>
                Drag the map to pinpoint your exact location. We'll find institutes near this area.
              </p>
              <button 
                className="btn-primary" 
                style={{ width: '100%', padding: '12px' }}
                onClick={() => {
                  setLocationVal('Connaught Place, Delhi');
                  setShowMap(false);
                  showToast('Location Selected from Map', 'success');
                }}
              >
                Confirm Location
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
