import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'
import './App.css'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ComparePage from './pages/ComparePage'
import DetailPage from './pages/DetailPage'
import AdminDashboard from './pages/AdminDashboard'
import TrendingPage from './pages/TrendingPage'
import ResourcesPage from './pages/ResourcesPage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import LandingPage from './pages/LandingPage'
import { auth } from './firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { 
  subscribeToInstitutes, 
  subscribeToWorkers, 
  subscribeToPlaces, 
  subscribeToRoutes, 
  submitBooking 
} from './lib/dataService'

import { 
  HomeIcon, SearchIcon, CompareIcon, ProfileIcon, BookmarkIcon, 
  FilterIcon, TrendingIcon, SunIcon, MoonIcon, BookOpenIcon, PlusIcon
} from './components/Icons'

import type { Page, Institute } from './types'

import { INSTITUTES } from './constants'

const PAGE_TITLES: Record<Page, string> = {
  home: 'Bridging Home',
  search: 'Find Mentors & Institutes',
  compare: 'Compare Instutites',
  detail: 'Explore More',
  admin: 'Admin Control Center',
  trending: 'Trending',
  resources: 'Resources',
  profile: 'Your Profile',
  login: 'Welcome to Bridging',
  landing: 'Welcome',
}

export default function App() {
  const [page, setPage] = useState<Page>('landing')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [institutes, setInstitutes] = useState<Institute[]>(INSTITUTES)
  const [selectedInstitute, setSelectedInstitute] = useState<Institute>(INSTITUTES[0])
  const [compareList, setCompareList] = useState<(string | number)[]>([])
  const [savedList, setSavedList] = useState<(string | number)[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchCategory, setSearchCategory] = useState('All')
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info' | 'error'} | null>(null)
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', grade: '', pin: '' })
  const [role, setRole] = useState<'user' | 'admin'>('user')
  const [exploreAccess, setExploreAccess] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [currentUser, setCurrentUser] = useState<{email: string, role: string, name: string} | null>(null)

  // Facility Management State (SwachhNet / Clean College features)
  const [workers, setWorkers] = useState<{ id: string, name: string, status: string }[]>([
    { id: '1', name: 'Ramesh Kumar', status: 'Available' },
    { id: '2', name: 'Suresh Singh', status: 'On Route' }
  ])
  const [places, setPlaces] = useState<{ id: string, name: string, type: string }[]>([
    { id: '1', name: 'Main Block Restrooms', type: 'Restroom' },
    { id: '2', name: 'Library 1st Floor', type: 'Hallway' }
  ])
  const [routes, setRoutes] = useState<{ id: string, workerId: string, placeId: string, status: string }[]>([
    { id: '1', workerId: '2', placeId: '1', status: 'In Progress' }
  ])

  // Initialize Auth from Firebase and LocalStorage
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User Profile / Saves / Favorites
        const userData = {
          email: user.email || '',
          role: localStorage.getItem('bridging_user_role') || 'student',
          name: user.displayName || user.email?.split('@')[0] || 'User'
        }
        setCurrentUser(userData)
        setIsAuthenticated(true)
        setRole(userData.role === 'institute' ? 'admin' : 'user')
      } else {
        // User is signed out
        setIsAuthenticated(false)
        setCurrentUser(null)
        setRole('user')
      }
    })

    // Subscribe to Firestore institutes
    const unsubscribeInstitutes = subscribeToInstitutes((updatedInstitutes) => {
      if (updatedInstitutes.length > 0) {
        setInstitutes(updatedInstitutes)
      }
    })

    // Subscribe to Facility Management Data
    const unsubscribeWorkers = subscribeToWorkers(setWorkers)
    const unsubscribePlaces = subscribeToPlaces(setPlaces)
    const unsubscribeRoutes = subscribeToRoutes(setRoutes)

    const savedTheme = localStorage.getItem('bridging_theme')
    if (savedTheme === 'dark') {
      setTheme('dark')
    }

    return () => {
      unsubscribeAuth()
      unsubscribeInstitutes()
      unsubscribeWorkers()
      unsubscribePlaces()
      unsubscribeRoutes()
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('bridging_theme', newTheme)
  }

  useEffect(() => {
    if (page === 'landing' && isAuthenticated) {
      setPage('home')
    }
  }, [isAuthenticated, page])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setIsAuthenticated(false)
      setCurrentUser(null)
      setRole('user')
      localStorage.removeItem('bridging_user_role')
      showToast('Logged out successfully', 'info')
      setPage('landing')
    } catch (error) {
      showToast('Error signing out', 'error')
    }
  }

  const handleExploreNav = (target: Page) => {
    if (!isAuthenticated) {
      showToast('Please login to access this feature', 'error')
      setShowLoginModal(true)
      return;
    }
    if (role === 'admin' || exploreAccess) {
      navigate(target)
    } else {
      showToast('Admin has restricted this feature for users.', 'error')
    }
  }

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const navigate = (p: Page, options?: { institute?: Institute, query?: string, category?: string }) => {
    // Authentication Check for all private routes
    if (p !== 'landing' && p !== 'login' && !isAuthenticated) {
      showToast('Please login to access the platform', 'error')
      setShowLoginModal(true)
      return;
    }

    if (p === 'login') {
      setShowLoginModal(true)
      return;
    }

    if (options?.institute) setSelectedInstitute(options.institute)
    if (options?.query !== undefined) setSearchQuery(options.query)
    if (options?.category !== undefined) setSearchCategory(options.category)
    
    setPage(p)
    // scroll content area back to top
    const el = document.querySelector('.page-content')
    if (el) el.scrollTop = 0
  }

  const toggleCompare = (id: string | number) => {
    setCompareList(prev => {
      const exists = prev.includes(id)
      if (exists) {
        showToast('Removed from comparison', 'info')
        return prev.filter(item => item !== id)
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 institutes', 'info')
        return prev
      }
      showToast('Added to comparison')
      return [...prev, id]
    })
  }

  const toggleSave = (id: string | number) => {
    setSavedList(prev => {
      const exists = prev.includes(id)
      if (exists) {
        showToast('Removed from saved', 'info')
        return prev.filter(item => item !== id)
      }
      showToast('Saved to your profile')
      return [...prev, id]
    })
  }

  const handleBookTrial = (e: React.MouseEvent) => {
    e.stopPropagation()
    setBookingForm({ name: '', phone: '', grade: '', pin: '' }) // Reset form when opening
    setShowBookingModal(true)
  }

  const validateBooking = () => {
    const { name, phone, grade, pin } = bookingForm
    
    if (!name.trim()) {
      showToast('Please enter your name', 'error')
      return false
    }
    
    if (name.length < 3) {
      showToast('Name must be at least 3 characters', 'error')
      return false
    }

    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanPhone.length !== 10) {
      showToast('Please enter a valid 10-digit phone number', 'error')
      return false
    }

    const pinPattern = /^[0-9]{6}$/
    if (!pinPattern.test(pin)) {
      showToast('Please enter a valid 6-digit pin code', 'error')
      return false
    }

    if (!grade || grade === 'Select Class') {
      showToast('Please select a class', 'error')
      return false
    }

    return true
  }

  if (page === 'landing') {
    return (
      <div className={theme === 'dark' ? 'dark-mode' : ''} style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <LandingPage navigate={navigate} showToast={showToast} theme={theme} toggleTheme={toggleTheme} />
        {showLoginModal && <LoginPage navigate={navigate} closeLogin={() => setShowLoginModal(false)} />}
      </div>
    )
  }

  return (
    <div className={`app-shell ${theme === 'dark' ? 'dark-mode' : ''}`} style={{ transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}>
      {/* ===== DESKTOP SIDEBAR ===== */}
      <aside className="sidebar-nav" id="sidebar">
        <div className="sidebar-logo">Bridging<span>.academy</span></div>

        <div className="sidebar-section-label">Main Explorer</div>
        {([
          { id: 'home', label: 'Discover', icon: <HomeIcon /> },
          { id: 'search', label: 'Institute Search', icon: <SearchIcon /> },
          { id: 'compare', label: 'Comparison Tool', icon: <CompareIcon /> },
          { id: 'admin', label: 'Admin Dashboard', icon: <FilterIcon /> },
        ] as { id: Page; label: string; icon: React.ReactNode }[]).map(item => (
          <button
            key={item.id}
            id={`sidebar-${item.id}`}
            className={`sidebar-item ${page === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
          >
            {item.icon}
            {item.label}
          </button>
        ))}

        <div className="sidebar-divider" />
        <div className="sidebar-section-label">Explore</div>
        <button className={`sidebar-item ${page === 'trending' ? 'active' : ''}`} id="sidebar-trending" onClick={() => handleExploreNav('trending')}>
          <TrendingIcon /> Trending
        </button>
        <button className={`sidebar-item ${page === 'resources' ? 'active' : ''}`} id="sidebar-resources" onClick={() => handleExploreNav('resources')}>
          <BookOpenIcon /> Resources
        </button>
        <button className={`sidebar-item ${page === 'profile' ? 'active' : ''}`} id="sidebar-profile" onClick={() => handleExploreNav('profile')}>
          <ProfileIcon /> Profile
        </button>

        {isAuthenticated && (
          <div style={{ marginTop: 'auto', padding: '20px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-main)', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                {currentUser?.name.slice(0, 1).toUpperCase()}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser?.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{currentUser?.role}</div>
              </div>
            </div>
            <button 
              onClick={() => navigate('profile')}
              style={{ width: '100%', padding: '12px', border: '1px solid var(--border-main)', borderRadius: '8px', fontSize: 14, background: 'var(--bg-card)', color: 'var(--text-main)', fontWeight: 600, cursor: 'pointer', marginTop: 12 }}>
              View Profile
            </button>
          </div>
        )}

        <div className="sidebar-cta" style={{ marginTop: 24 }}>
          <div className="sidebar-cta-title">Free Counseling</div>
          <div className="sidebar-cta-sub">Get matched with the perfect institute for you.</div>
          <button className="sidebar-cta-btn" id="sidebar-cta-btn" onClick={() => navigate('search')}>Get Started</button>
        </div>
      </aside>

      {/* ===== MAIN AREA ===== */}
      <div className="desktop-main">
        {/* Desktop top bar */}
        <div className="desktop-topbar">
          <span className="topbar-title">{PAGE_TITLES[page]}</span>
          <div className="topbar-right">
            <div className="topbar-search" onClick={() => navigate('search')}>
              <SearchIcon /> Search institutes...
            </div>
            <div className="topbar-actions">
              <button className="topbar-btn" id="topbar-saved" onClick={() => showToast('Saved feature coming soon!', 'info')}>
                <BookmarkIcon />
                {savedList.length > 0 && <span className="badge-count">{savedList.length}</span>}
              </button>
              <button 
                className={`topbar-btn ${compareList.length > 0 ? 'active' : ''}`} 
                id="topbar-compare" 
                onClick={() => navigate('compare')}
              >
                <CompareIcon />
                {compareList.length > 0 && <span className="badge-count">{compareList.length}</span>}
              </button>
              
              {isAuthenticated && (
                <button className="topbar-btn" id="theme-toggle" onClick={toggleTheme}>
                  {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>
              )}

              {isAuthenticated && (
                <button 
                  className="topbar-btn" 
                  onClick={() => navigate('profile')}
                  style={{ overflow: 'hidden', padding: 0 }}
                >
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primary)', color: 'white', fontWeight: 800 }}>
                    {currentUser?.name.slice(0, 1).toUpperCase()}
                  </div>
                </button>
              )}

              {!isAuthenticated ? (
                <button 
                  className="topbar-login" 
                  onClick={() => navigate('login')}
                >
                  Login / Sign Up
                </button>
              ) : (
                <>
                  <button 
                    className="topbar-login" 
                    style={{ borderColor: role === 'admin' ? 'var(--accent)' : 'var(--primary)', color: role === 'admin' ? 'var(--accent)' : 'var(--primary)', marginRight: 10 }}
                    onClick={() => {
                      setRole(role === 'user' ? 'admin' : 'user')
                      showToast(role === 'user' ? 'Switched to Admin View' : 'Switched to User View', 'info')
                    }}
                  >
                    {role === 'user' ? 'View as Admin' : 'View as User'}
                  </button>
                  {role === 'admin' && (
                    <button className="topbar-login" onClick={() => navigate('admin')} style={{ marginRight: 10 }}>Dashboard</button>
                  )}
                  <button 
                    className="topbar-login" 
                    onClick={handleLogout}
                    style={{ background: 'var(--gray-200)', border: 'none', color: 'var(--gray-700)' }}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="page-content">
          <div className="desktop-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 15, scale: 0.98, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, scale: 0.98, filter: 'blur(8px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {page === 'home' && <HomePage navigate={navigate} showToast={showToast} institutes={institutes} />}
                {page === 'search' && (
                  <SearchPage 
                    navigate={navigate} 
                    initialQuery={searchQuery} 
                    initialCategory={searchCategory}
                    compareList={compareList}
                    toggleCompare={toggleCompare}
                    savedList={savedList}
                    toggleSave={toggleSave}
                    showToast={showToast}
                    institutes={institutes}
                  />
                )}
                {page === 'compare' && (
                  <ComparePage 
                    navigate={navigate} 
                    compareList={compareList} 
                    toggleCompare={toggleCompare} 
                    handleBookTrial={handleBookTrial}
                    showToast={showToast}
                    institutes={institutes}
                  />
                )}
                {page === 'detail' && (
                  <DetailPage 
                    navigate={navigate} 
                    institute={selectedInstitute} 
                    compareList={compareList} 
                    toggleCompare={toggleCompare}
                    savedList={savedList}
                    toggleSave={toggleSave}
                    handleBookTrial={handleBookTrial}
                    showToast={showToast}
                  />
                )}
                {page === 'admin' && isAuthenticated && (
                  <AdminDashboard 
                    institutes={institutes} 
                    setInstitutes={setInstitutes} 
                    navigate={navigate} 
                    showToast={showToast} 
                    exploreAccess={exploreAccess}
                    setExploreAccess={setExploreAccess}
                    workers={workers}
                    setWorkers={setWorkers}
                    places={places}
                    setPlaces={setPlaces}
                    routes={routes}
                    setRoutes={setRoutes}
                  />
                )}
                {page === 'trending' && <TrendingPage />}
                {page === 'resources' && <ResourcesPage />}
                {page === 'profile' && <ProfilePage user={currentUser} onLogout={handleLogout} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ===== MOBILE BOTTOM NAV ===== */}
      <nav className="bottom-nav animate-fade-up">
        <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => navigate('home')} id="nav-home">
          <HomeIcon /><span>Discover</span>
        </button>
        <button className={`nav-item ${page === 'search' ? 'active' : ''}`} onClick={() => navigate('search')} id="nav-search">
          <SearchIcon /><span>Explore</span>
        </button>
        <button className="nav-center-btn" onClick={() => navigate('search')} id="nav-quick-action" title="Quick Search">
          <PlusIcon />
        </button>
        <button className={`nav-item ${page === 'compare' ? 'active' : ''}`} onClick={() => navigate('compare')} id="nav-compare">
          <CompareIcon /><span>Compare</span>
        </button>
        <button className={`nav-item ${page === 'profile' ? 'active' : ''}`} onClick={() => handleExploreNav('profile')} id="nav-profile">
          <ProfileIcon /><span>Account</span>
        </button>
      </nav>

      {/* ===== BOOKING MODAL ===== */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Book a Free Trial Session</h3>
              <button className="modal-close" onClick={() => setShowBookingModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p>Experience the teaching methodology of <strong>{selectedInstitute.name}</strong> before you enroll.</p>
              <div className="form-group">
                <label>Parent/Student Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your full name" 
                  value={bookingForm.name}
                  onChange={e => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="10-digit mobile number" 
                  value={bookingForm.phone}
                  onChange={e => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Pin Code (6 digits)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 110001" 
                  maxLength={6}
                  value={bookingForm.pin}
                  onChange={e => setBookingForm(prev => ({ ...prev, pin: e.target.value.replace(/\D/g, '') }))}
                />
              </div>
              <div className="form-group">
                <label>Standard/Class</label>
                <select 
                  value={bookingForm.grade}
                  onChange={e => setBookingForm(prev => ({ ...prev, grade: e.target.value }))}
                >
                  <option>Select Class</option>
                  <option>9th Standard</option>
                  <option>10th Standard</option>
                  <option>11th Standard</option>
                  <option>12th Standard</option>
                  <option>Dropper/Repeater</option>
                </select>
              </div>
              <button className="btn-primary" style={{ width: '100%', marginTop: 12, padding: '12px' }} onClick={async () => {
                if (validateBooking()) {
                  try {
                    // Connect to Backend: Call Cloud Function
                    await submitBooking({
                      ...bookingForm,
                      instituteId: selectedInstitute.id,
                      instituteName: selectedInstitute.name
                    })
                    setShowBookingModal(false)
                    showToast('Trial session booked! Our counselor will call you within 24 hours.', 'success')
                  } catch (error) {
                    showToast('Failed to book trial. Please try again.', 'error')
                  }
                }
              }}>
                Confirm Booking
              </button>
              <p className="modal-note">By clicking confirm, you agree to our terms and conditions.</p>
            </div>
          </div>
        </div>
      )}

      {/* ===== TOAST ===== */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <div className="toast-icon">
            {toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'}
          </div>
          <div className="toast-message">{toast.message}</div>
        </div>
      )}

      {/* ===== FLOATING COMPARE BAR ===== */}
      {compareList.length > 0 && page !== 'compare' && (
        <div className="floating-compare">
          <div className="compare-info">
            <span className="compare-count">{compareList.length}/3</span> Selected for comparison
          </div>
          <button className="btn-compare-float" onClick={() => navigate('compare')}>
            Compare Now
          </button>
        </div>
      )}

      {showLoginModal && (
        <LoginPage navigate={navigate} closeLogin={() => setShowLoginModal(false)} />
      )}
    </div>
  )
}
