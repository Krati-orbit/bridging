import { useState } from 'react'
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

// ===== Icons =====
export const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
  </svg>
)
export const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="20" height="20">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
)
export const CompareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="20" height="20">
    <path d="M18 20V10M12 20V4M6 20v-6"/>
  </svg>
)
export const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
  </svg>
)
export const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
)
export const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
)
export const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="16" height="16">
    <path d="M12 5v14M5 12h14"/>
  </svg>
)
export const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="13" height="13">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>
)
export const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="18" height="18">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>
  </svg>
)
export const BookmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="18" height="18">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
  </svg>
)
export const FilterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="15" height="15">
    <path d="M4 6h16M7 12h10M10 18h4"/>
  </svg>
)
export const BackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="20" height="20">
    <path d="M19 12H5M12 5l-7 7 7 7"/>
  </svg>
)
export const BookOpenIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="20" height="20">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
export const TrendingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="20" height="20">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
  </svg>
)
export const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
    <line x1="9" y1="3" x2="9" y2="18"></line>
    <line x1="15" y1="6" x2="15" y2="21"></line>
  </svg>
)

export type Page = 'home' | 'search' | 'compare' | 'detail' | 'admin' | 'trending' | 'resources' | 'profile' | 'login' | 'landing'

export interface Institute {
  id: number
  name: string
  location: string
  area: string
  rating: number
  reviews: number
  fee: string
  subjects: string[]
  badge?: string
  badgeColor?: string
  successRate: number
  students: number
  yearsAvg: number
  emoji: string
  gradient: string
  overview: string
  programs: Array<{ name: string; desc: string; duration: string; badge?: string; btnColor: 'teal' | 'outline' }>
  faculty: Array<{ name: string; role: string; exp: string; initials: string }>
}

export const INSTITUTES: Institute[] = [
  {
    id: 1,
    name: 'Allen Career Institute',
    location: 'Sec-14, Old DLF Colony, Gurugram',
    area: 'Gurugram',
    rating: 4.8,
    reviews: 1250,
    fee: '₹1,45,000',
    subjects: ['JEE', 'NEET', 'Foundation'],
    badge: 'NATIONALLY RECOGNIZED',
    badgeColor: 'badge-teal',
    successRate: 98,
    students: 1500,
    yearsAvg: 35,
    emoji: '📗',
    gradient: 'linear-gradient(135deg, #0d9488, #065f46)',
    overview: 'ALLEN Career Institute is a premier coaching institute for the preparation of JEE (Main+Advanced), JEE (Main), Pre-Medical (NEET-UG), Pre-Nurture & Career Foundation (Class VI to X, NTSE & Olympiads).',
    programs: [
      { name: 'Nurture Batch (Class 11)', desc: 'Two-year program for JEE/NEET.', duration: '2 Years', badge: 'POPULAR', btnColor: 'teal' },
      { name: 'Leader Batch (Class 12 Passed)', desc: 'One-year intensive program.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'Pramod Maheshwari', role: 'Physics Expert', exp: '25+ Yrs', initials: 'PM' },
      { name: 'Dr. AS Singh', role: 'Biology Head', exp: '20+ Yrs', initials: 'AS' }
    ],
  },
  {
    id: 2,
    name: 'Aakash Educational Services',
    location: 'South Extension Part 1, Delhi',
    area: 'South Delhi',
    rating: 4.6,
    reviews: 980,
    fee: '₹1,30,000',
    subjects: ['NEET', 'JEE', 'Olympiads'],
    badge: 'MEDICAL SPECIALIST',
    badgeColor: 'badge-orange',
    successRate: 95,
    students: 1200,
    yearsAvg: 30,
    emoji: '🩺',
    gradient: 'linear-gradient(135deg, #1e40af, #1e3a8a)',
    overview: 'Aakash Educational Services Limited (AESL) is a leading educational institution in India that provides comprehensive test preparatory services for students preparing for Medical (NEET) and Engineering Entrance Exams (JEE).',
    programs: [
      { name: 'Two Year Integrated Course', desc: 'For Class 11 students aiming for NEET/JEE.', duration: '2 Years', badge: 'TOP RATED', btnColor: 'teal' },
      { name: 'One Year Dropper Course', desc: 'Intensive prep for Class 12 pass-outs.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'JC Chaudhry', role: 'Botany Expert', exp: '30+ Yrs', initials: 'JC' },
      { name: 'Dr. RK Sharma', role: 'Zoology Head', exp: '22+ Yrs', initials: 'RS' }
    ],
  },
  {
    id: 3,
    name: 'Vajiram and Ravi',
    location: 'Old Rajinder Nagar, Delhi',
    area: 'Central Delhi',
    rating: 4.9,
    reviews: 2100,
    fee: '₹1,75,000',
    subjects: ['UPSC CSE'],
    badge: 'TOP CHOICE FOR UPSC',
    badgeColor: 'badge-purple',
    successRate: 65, 
    students: 3000,
    yearsAvg: 45,
    emoji: '🏛️',
    gradient: 'linear-gradient(135deg, #6d28d9, #4c1d95)',
    overview: 'Vajiram and Ravi is India\'s well-known Institute and the Best IAS Coaching in Delhi preparing candidates for the Civil Services Examination at all three levels – UPSC Preliminary Test, UPSC Main Examination and Personality Test.',
    programs: [
      { name: 'General Studies Comprehensive', desc: 'Covers Prelims and Mains GS syllabus.', duration: '10 Months', badge: 'FLAGSHIP', btnColor: 'teal' },
      { name: 'Optional Subject Batches', desc: 'Specialized coaching for various optional subjects.', duration: '4-5 Months', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'P.S. Ravindran', role: 'Director & Faculty', exp: '40+ Yrs', initials: 'PR' },
      { name: 'Dr. Gautam', role: 'History Expert', exp: '25+ Yrs', initials: 'DG' }
    ],
  },
  {
    id: 4,
    name: 'Motion Education P. Ltd.',
    location: 'Janakpuri, Delhi',
    area: 'West Delhi',
    rating: 4.5,
    reviews: 450,
    fee: '₹1,15,000',
    subjects: ['JEE', 'NEET'],
    badge: 'INNOVATIVE LEARNING',
    badgeColor: 'badge-green',
    successRate: 90,
    students: 800,
    yearsAvg: 15,
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #059669, #047857)',
    overview: 'Motion is a premier coaching institute known for its innovative teaching methodologies and personalized attention, focusing strongly on clearing fundamentals for JEE and NEET aspirants.',
    programs: [
      { name: 'Nurture (Class 11)', desc: 'Strong foundation for JEE/NEET.', duration: '2 Years', btnColor: 'teal' },
      { name: 'Repeater Course', desc: 'Focused preparation for drop-out students.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'Nitin Vijay', role: 'Physics (NV Sir)', exp: '18+ Yrs', initials: 'NV' },
      { name: 'Amit Verma', role: 'Mathematics', exp: '15+ Yrs', initials: 'AV' }
    ],
  }
]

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
  const [institutes, setInstitutes] = useState<Institute[]>(INSTITUTES)
  const [selectedInstitute, setSelectedInstitute] = useState<Institute>(INSTITUTES[0])
  const [compareList, setCompareList] = useState<number[]>([])
  const [savedList, setSavedList] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchCategory, setSearchCategory] = useState('All')
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info' | 'error'} | null>(null)
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', grade: '', pin: '' })
  
  // Custom Role Simulation state
  const [role, setRole] = useState<'user' | 'admin'>('user')
  const [exploreAccess, setExploreAccess] = useState(false)

  const handleLogin = (details: any) => {
    setIsAuthenticated(true)
    setRole(details.role === 'institute' ? 'admin' : 'user')
    showToast('Login successful!', 'success')
    setPage('home')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setRole('user')
    showToast('Logged out successfully', 'info')
    setPage('landing')
  }

  const handleExploreNav = (target: Page) => {
    if (!isAuthenticated) {
      showToast('Please login to access this feature', 'error')
      setPage('login')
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
      setPage('login')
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

  const toggleCompare = (id: number) => {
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

  const toggleSave = (id: number) => {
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
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--white)', padding: 20, textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', color: 'var(--gray-900)', marginBottom: '16px' }}>Welcome to Bridging.academy</h1>
        <p style={{ color: 'var(--gray-600)', maxWidth: '400px', lineHeight: '1.6' }}>
          This is a plain landing page visible to unauthenticated users. 
          We are going to design this fully later. For now, please login to access the dashboard and features.
        </p>
        <button onClick={() => navigate('login')} style={{ background: 'var(--teal)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', marginTop: '24px', cursor: 'pointer', fontWeight: 600 }}>
          Go to Login
        </button>
      </div>
    )
  }

  if (page === 'login') {
    return <LoginPage onLogin={handleLogin} navigate={navigate} />
  }

  return (
    <div className="app-shell">
      {/* ===== DESKTOP SIDEBAR ===== */}
      <aside className="sidebar-nav" id="sidebar">
        <div className="sidebar-logo">Bridging<span>.academy</span></div>

        <div className="sidebar-section-label">Menu</div>
        {([
          { id: 'home', label: 'Home', icon: <HomeIcon /> },
          { id: 'search', label: 'Find Institutes', icon: <SearchIcon /> },
          { id: 'compare', label: 'Compare', icon: <CompareIcon /> },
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

        <div className="sidebar-cta" style={{ marginTop: 24 }}>
          <div className="sidebar-cta-title">Free Counseling</div>
          <div className="sidebar-cta-sub">Get matched with the perfect institute for you.</div>
          <button className="sidebar-cta-btn" id="sidebar-cta-btn">Get Started</button>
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
              {!isAuthenticated ? (
                <button 
                  className="topbar-login" 
                  onClick={() => navigate('login')}
                  style={{ borderColor: 'var(--teal)', color: 'var(--teal)' }}
                >
                  Login / Sign Up
                </button>
              ) : (
                <>
                  <button 
                    className="topbar-login" 
                    style={{ borderColor: role === 'admin' ? 'var(--orange)' : 'var(--teal)', color: role === 'admin' ? 'var(--orange)' : 'var(--teal)', marginRight: 10 }}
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
                  />
                )}
                {page === 'trending' && <TrendingPage />}
                {page === 'resources' && <ResourcesPage />}
                {page === 'profile' && <ProfilePage />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ===== MOBILE BOTTOM NAV ===== */}
      <nav className="bottom-nav">
        <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => navigate('home')} id="nav-home">
          <HomeIcon /><span>Home</span>
        </button>
        <button className={`nav-item ${page === 'search' ? 'active' : ''}`} onClick={() => navigate('search')} id="nav-search">
          <SearchIcon /><span>Search</span>
        </button>
        <button className="nav-center-btn" onClick={() => navigate('compare')} id="nav-compare-center">
          <CompareIcon />
        </button>
        <button className={`nav-item ${page === 'compare' ? 'active' : ''}`} onClick={() => navigate('compare')} id="nav-compare">
          <CompareIcon /><span>Compare</span>
        </button>
        <button className={`nav-item ${page === 'profile' ? 'active' : ''}`} onClick={() => handleExploreNav('profile')} id="nav-profile">
          <ProfileIcon /><span>Profile</span>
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
              <button className="btn-primary" style={{ width: '100%', marginTop: 12, padding: '12px' }} onClick={() => {
                if (validateBooking()) {
                  setShowBookingModal(false)
                  showToast('Trial session booked! Our counselor will call you within 24 hours.', 'success')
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
    </div>
  )
}
