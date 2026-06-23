import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, CheckCircle2, ShieldCheck, ArrowRight, Star, GraduationCap, Building2, BookX, Zap, Users, Crosshair, BadgeCheck, Sun, Moon } from 'lucide-react'
import type { Page } from '../types'
import { FloatingElements } from '../components/FloatingElements'

interface LandingPageProps {
  navigate: (page: Page) => void;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function LandingPage({ navigate, showToast, theme, toggleTheme }: LandingPageProps) {
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizStep, setQuizStep] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [typewriterText, setTypewriterText] = useState('')
  const [typewriterCycle, setTypewriterCycle] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [recentActivity, setRecentActivity] = useState<Array<{name: string; location: string; time: string}>>([])
  const headlines = ['Physics', 'IIT-JEE', 'NEET', 'UPSC']
  // Typewriter Effect
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const currentWord = headlines[typewriterCycle];

    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypewriterText(currentWord.slice(0, typewriterText.length - 1));
        if (typewriterText.length <= 1) {
          setIsDeleting(false);
          setTypewriterCycle((prev) => (prev + 1) % headlines.length);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypewriterText(currentWord.slice(0, typewriterText.length + 1));
        if (typewriterText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting, typewriterCycle]);


  // Recent Activity Toast (simulated)
  useEffect(() => {
    const locations = ['Sanjay Place', 'Khandari', 'Kamla Nagar', 'Dayalbagh', 'Shahganj', 'Sikandra', 'Fatehabad Road'];
    const names = ['Rahul S.', 'Priya G.', 'Amit S.', 'Sneha P.', 'Vikram Y.', 'Ananya R.', 'Karan M.', 'Deepika T.'];
    
    const generateActivity = () => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      const minutesAgo = Math.floor(Math.random() * 15) + 1;
      
      return {
        name: randomName,
        location: randomLocation,
        time: `${minutesAgo} min ago`
      };
    };

    // Generate initial activities
    const initialActivities = Array.from({ length: 3 }, () => generateActivity());
    setRecentActivity(initialActivities);

    // Generate new activity every 5-15 seconds
    const interval = setInterval(() => {
      setRecentActivity(prev => {
        const newActivity = generateActivity();
        // Keep only last 3 activities
        const updated = [newActivity, ...prev.slice(0, 2)];
        return updated;
      });
    }, Math.floor(Math.random() * 10000) + 5000); // 5-15 seconds

    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for How it Works section
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stepElement = entry.target as HTMLElement;
          const stepIndex = parseInt(stepElement.dataset.step || '0');
          setCurrentStep(stepIndex);
        }
      });
    }, observerOptions);

    const steps = document.querySelectorAll('[data-step]');
    steps.forEach(step => observer.observe(step));

    return () => observer.disconnect();
  }, []);

  // KUTE.js Liquid Animation
  useEffect(() => {
    // @ts-ignore
    if (typeof KUTE !== 'undefined') {
      // @ts-ignore
      const tween = KUTE.fromTo(
        '#liquid-blob',
        { path: '#liquid-blob' },
        { path: '#liquid-blob-target' },
        { repeat: Infinity, yoyo: true, duration: 5000, easing: 'easingCubicInOut' }
      );
      tween.start();
      return () => tween.stop();
    }
  }, []);

  const quizSteps = [
    { question: "What is your primary goal?", options: ["JEE / Engineering", "NEET / Medical", "UPSC / Civil Services", "Foundation (Class 6-10)"] },
    { question: "Where are you looking for coaching?", options: ["North Delhi", "South Delhi", "Gurugram", "Remote / Online"] }
  ]

  const handleNextQuiz = () => {
    if (quizStep < quizSteps.length - 1) {
      setQuizStep(prev => prev + 1)
    } else {
      setShowQuiz(false)
      navigate('login') // Send them to login/signup once collected
    }
  }

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  return (
    <div className="landing-layout" style={{ background: 'var(--bg-main)', minHeight: '100vh', width: '100%', flex: 1, fontFamily: 'var(--font)', color: 'var(--text-main)', overflowX: 'hidden' }}>
      <style>
        {`
          .landing-title { font-size: clamp(36px, 8vw, 56px); line-height: 1.15; font-weight: 900; color: var(--text-main); margin-bottom: 24px; letter-spacing: -1px; }
          .landing-subtitle { font-size: clamp(16px, 4vw, 18px); color: var(--text-muted); line-height: 1.6; margin-bottom: 40px; max-width: 800px; margin-left: auto; margin-right: auto; }
          .section-padding { padding: 100px 20px; }
          .header-nav a { display: none; }
          .header-padding { padding: 16px 16px; width: 100%; box-sizing: border-box; }
          .trust-grid { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 32px; }
          .trust-item { display: flex; align-items: center; gap: 16px; justify-content: flex-start; width: 100%; }
          .final-cta-padding { padding: 120px 20px; }
          .final-cta-title { font-size: clamp(32px, 8vw, 48px); font-weight: 900; margin-bottom: 24px; line-height: 1.1; color: var(--text-main); }
          .responsive-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; width: 100%; }
          .quiz-card { padding: 32px; border-radius: 24px; }
          .container-max { max-width: 1200px; margin: 0 auto; width: 100%; }
          .glass-panel { background: var(--bg-card); backdrop-filter: blur(16px); border: 1px solid var(--border-soft); border-radius: 24px; box-shadow: var(--shadow-xl); }
          
          .typewriter-cursor { display: inline-block; width: 3px; height: 1.1em; background: var(--primary); margin-left: 4px; vertical-align: middle; animation: blink 1s infinite; }
          @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
          
          .timeline-glow { position: absolute; inset: -2px; background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 26px; z-index: -1; opacity: 0; transition: opacity 0.4s ease; filter: blur(12px); }
          .active .timeline-glow { opacity: 0.4; }


          @media (min-width: 768px) {
            .header-nav a { display: inline-block; }
            .header-padding { padding: 16px 24px; }
            .trust-item { width: auto; justify-content: center; }
          }
          
          @media (max-width: 768px) {
            .section-padding { padding: 60px 16px; }
            .final-cta-padding { padding: 80px 16px; }
            .trust-grid { flex-direction: column; align-items: flex-start; gap: 24px; }
            .responsive-grid { grid-template-columns: 1fr; gap: 24px; }
            .quiz-card { padding: 24px 16px; }
            .header-nav { gap: 16px !important; }
            .hide-on-mobile { display: none !important; }
          }
          .pulse-ripple { animation: pulse-glow 2s infinite; }
          @keyframes pulse-glow {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(16, 185, 129, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
          }
          
          .btn-interactive { position: relative; overflow: hidden; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
          .btn-interactive:hover { transform: scale(1.05) translateY(-2px); box-shadow: var(--shadow-lg); }
          .btn-interactive:active { transform: scale(0.98); }
        `}
      </style>
      
      {/* Sticky Header */}
      <header className="header-padding" style={{
        position: 'sticky', top: 0, zIndex: 100, background: 'var(--header-bg)', 
        backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-soft)',
        padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 900, fontSize: '22px', color: 'var(--text-main)', letterSpacing: '-1px' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '8px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' }}>
            <MapPin size={22} />
          </div>
          Bridging<span style={{ fontWeight: 400, opacity: 0.8 }}>.academy</span>
        </div>
        <nav className="header-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <a href="#how-it-works" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>How it Works</a>
          <a href="#institutes" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>For Institutes</a>
          <button 
            onClick={toggleTheme} 
            style={{ 
              background: 'transparent', border: 'none', color: 'var(--text-main)', 
              cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '8px'
            }}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
          </button>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('login')}
            className="btn-primary btn-interactive"
            style={{ padding: '10px 24px', borderRadius: '50px' }}
          >
            Get Started
          </motion.button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="section-padding" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden', width: '100%', background: 'radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.08) 0%, transparent 70%)' }}>
        {/* Liquid Background Effect */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '140%', height: '140%', zIndex: 0, opacity: 0.6, pointerEvents: 'none', filter: 'blur(40px)' }}>
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="blob-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#8b5cf6', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#ec4899', stopOpacity: 0.8 }} />
              </linearGradient>
            </defs>
            <path id="liquid-blob" fill="url(#blob-gradient)" d="M44.7,-76.4C58.2,-69.2,70.1,-58.5,77.4,-45.4C84.7,-32.3,87.4,-16.1,84.7,-1.5C82.1,13.1,74,26.1,65,37.3C56,48.4,46,57.6,34.4,63.9C22.7,70.1,9.4,73.4,-4.1,80.5C-17.5,87.6,-31.1,98.5,-42.6,97.4C-54.1,96.3,-63.5,83.1,-71.3,70.1C-79.1,57.1,-85.4,44.2,-88.7,30.5C-92,16.8,-92.4,2.3,-89.6,-11.1C-86.8,-24.5,-80.8,-36.8,-72.1,-47.1C-63.4,-57.4,-51.9,-65.7,-39.8,-73.6C-27.6,-81.4,-14.8,-88.8,0.7,-90.1C16.3,-91.3,31.2,-83.5,44.7,-76.4Z" transform="translate(100 100)" />
            <path id="liquid-blob-target" style={{ visibility: 'hidden' }} d="M39.1,-65.6C51.5,-59,62.1,-48.9,70.7,-36.6C79.3,-24.3,85.9,-9.8,85.6,4.6C85.2,19,77.9,33.3,68,45.4C58,57.5,45.4,67.3,31.1,73.1C16.8,78.9,0.8,80.7,-14.8,78.1C-30.4,75.4,-45.6,68.4,-57.8,57.4C-70,46.5,-79.1,31.7,-82.1,16.2C-85.1,0.6,-82,-15.8,-74.6,-29.4C-67.2,-43,-55.6,-53.8,-42.5,-60.2C-29.4,-66.6,-14.7,-68.6,0.3,-69.1C15.3,-69.6,39.1,-65.6,39.1,-65.6Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, rgba(248, 250, 252, 0) 70%)', zIndex: 0 }} />
        {/* Interactive Floating Stickers - hidden on very small mobile to prevent text overlap */}
        <div className="hide-on-mobile" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, pointerEvents: 'none' }}>
          <FloatingElements />
        </div>

        
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(79, 70, 229, 0.2)', color: '#a5b4fc', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, marginBottom: '24px', border: '1px solid rgba(79, 70, 229, 0.3)' }}>
            <Star size={16} fill="#a5b4fc" /> India's #1 Coaching Discovery Platform
          </motion.div>
          
          {/* Typewriter Effect Headline */}
          <motion.h1 variants={fadeUp} className="landing-title">
            Finding the Right Coaching <br/>shouldn't be a
            <span style={{ color: 'var(--primary)', position: 'relative', display: 'inline-block', marginLeft: '12px' }}>
              {typewriterText}
              <span className="typewriter-cursor"></span>
            </span>.
          </motion.h1>
          
          <motion.p variants={fadeUp} className="landing-subtitle">
            Compare verified institutes in your area, book free demo classes, and secure your future with India's most trusted coaching portal.
          </motion.p>
          <motion.div variants={fadeUp}>
            {!showQuiz ? (
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowQuiz(true)}
                style={{ 
                  background: 'var(--secondary)', color: 'white', border: 'none', 
                  padding: '16px 34px', borderRadius: '50px', fontSize: '18px', fontWeight: 700, 
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px',
                  boxShadow: '0 10px 25px rgba(99, 102, 241, 0.3)'
                }}
                className="btn-interactive"
              >
                Start Discovery <ArrowRight size={20} />
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="quiz-card glass-panel"
                style={{
                  maxWidth: '400px' ,
                  margin: '0 auto' ,
                  textAlign: 'left' ,
                  borderRadius: '24px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  padding: '32px'
                }}
              >
                {/* Glassmorphism Effect on Quiz Card */}
                <div style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '8px', fontWeight: 600 }}>Step {quizStep + 1} of 2</div>
                <h3 style={{ fontSize: '20px', color: 'var(--text-main)', marginBottom: '20px', fontWeight: 700 }}>{quizSteps[quizStep].question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {quizSteps[quizStep].options.map((opt, i) => (
                    <motion.button 
                      key={i} 
                      whileHover={{ scale: 1.02, x: 5, backgroundColor: 'rgba(79, 70, 229, 0.1)', borderColor: '#4f46e5', color: '#ffffff' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNextQuiz}
                      style={{ 
                        background: 'rgba(255, 255, 255, 0.03)', 
                        backdropFilter: 'blur(10px)',
                        border: '1px solid var(--border-soft)', 
                        padding: '16px', 
                        borderRadius: '12px', 
                        textAlign: 'left', 
                        fontWeight: 500, 
                        color: 'var(--text-muted)', 
                        cursor: 'pointer', 
                        transition: 'all 0.2s'
                      }}
                    >
                      {opt}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
        </motion.div>
      </motion.div>
    </section>

      {/* Problem vs Solution */}
      <section className="section-padding" style={{ background: 'var(--bg-surface)', width: '100%', borderTop: '1px solid var(--border-soft)' }}>
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="landing-title" style={{ marginBottom: '16px', color: 'var(--text-main)' }}>The Old Way vs The Smart Way</h2>
            <p className="landing-subtitle" style={{ color: 'var(--text-muted)' }}>Stop wasting time wandering through the streets.</p>
          </div>
          
          <div className="responsive-grid">
            {/* Old Way */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ background: 'rgba(239, 68, 68, 0.02)', border: '1px solid rgba(239, 68, 68, 0.1)', borderRadius: '32px', padding: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#f87171', marginBottom: '24px', fontSize: '20px', fontWeight: 800 }}>
                <BookX size={28} /> Finding Coaching Traditionally
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px' }}>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px', color: '#f87171' }}>✕</div> Manual visits to multiple centers</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px', color: '#f87171' }}>✕</div> Confusing and hidden fee structures</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px', color: '#f87171' }}>✕</div> Fake testimonials and inflated results</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px', color: '#f87171' }}>✕</div> Making decisions based purely on ads</li>
              </ul>
            </motion.div>

            {/* Smart Way */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ background: 'var(--bg-card)', border: '1px solid var(--primary)', borderRadius: '32px', padding: '40px', position: 'relative', boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ position: 'absolute', top: '-16px', right: '32px', background: 'var(--primary)', color: 'white', padding: '8px 20px', borderRadius: '50px', fontSize: '12px', fontWeight: 900, boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' }}>THE SMART CHOICE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)', marginBottom: '24px', fontSize: '20px', fontWeight: 800 }}>
                <Zap size={28} /> With Bridging.academy
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="var(--primary)" /> Verified institutes & authentic reviews</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="var(--primary)" /> Side-by-side fee & faculty comparison</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="var(--primary)" /> One-click free demo class booking</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="var(--primary)" /> Data-backed recommendations</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="section-padding" style={{ background: 'var(--bg-main)', width: '100%' }}>
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="landing-title" style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Discover Excellence in 3 Steps</h2>
            <p className="landing-subtitle" style={{ color: 'var(--text-muted)' }}>Your dream score is just a few clicks away.</p>
          </div>

          {/* Interactive Timeline */}
          <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Vertical Line */}
            <div style={{ 
              position: 'absolute', 
              left: '50%', 
              top: '0', 
              bottom: '0', 
              width: '4px', 
              background: 'linear-gradient(to bottom, transparent, rgba(79, 70, 229, 0.3), transparent)', 
              transform: 'translateX(-50%)',
              zIndex: 0
            }} />
            
             {/* Timeline Items */}
            <div className="responsive-grid" style={{ position: 'relative', zIndex: 1, display: 'grid', gap: '32px' }}>
              {[
                { 
                  icon: <Search size={32} />, 
                  title: "1. Search", 
                  desc: "Enter your area and academic goals. We scan our extensive database of top-tier institutes.",
                  lottieUrl: "https://assets5.lottiefiles.com/packages/lf20_jcikwtux.json"
                },
                { 
                  icon: <Crosshair size={32} />, 
                  title: "2. Compare", 
                  desc: "Evaluate options side-by-side. Compare fees, faculty experience, past results, and genuine student reviews.",
                  lottieUrl: "https://assets2.lottiefiles.com/packages/lf20_usmfx6pp.json"
                },
                { 
                  icon: <GraduationCap size={32} />, 
                  title: "3. Book & Learn", 
                  desc: "Secure your seat for a free demo class instantly without any upfront payment or hassle.",
                  lottieUrl: "https://assets4.lottiefiles.com/packages/lf20_xiwsedka.json"
                }
              ].map((step, idx) => (
                <motion.div 
                  key={idx}
                  data-step={idx}
                  className={currentStep === idx ? 'active' : ''}
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true, margin: "-100px" }}
                  variants={{ 
                    hidden: { opacity: 0, y: 50, scale: 0.95 }, 
                    visible: { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1, 
                      transition: { 
                        delay: idx * 0.2, 
                        duration: 0.8,
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      } 
                    } 
                  }}
                  style={{ 
                    position: 'relative',
                    background: 'var(--bg-card)', 
                    border: '1px solid var(--border-soft)', 
                    borderRadius: '24px', 
                    padding: '40px 32px', 
                    textAlign: 'center',
                    boxShadow: currentStep === idx ? '0 20px 40px rgba(0,0,0,0.1)' : 'var(--shadow-sm)',
                    transition: 'all 0.4s ease'
                  }}
                >
                  <div className="timeline-glow" />
                  <div style={{ 
                    position: 'relative', 
                    background: '#4f46e5', 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 24px', 
                    color: 'white',
                    boxShadow: `${currentStep === idx ? '0 0 15px rgba(79, 70, 229, 0.6)' : 'none'}`
                  }}>
                    {step.icon}
                  </div>
                  
                  {/* Lottie Animation placeholder - using motion div as fallback */}
                  {currentStep === idx && (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{ margin: '16px auto', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <div className="pulse-ripple" style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '50%', opacity: 0.3 }} />
                    </motion.div>
                  )}
                  
                  <h3 style={{ 
                    fontSize: '22px', 
                    fontWeight: 700, 
                    marginBottom: '12px',
                    color: currentStep === idx ? 'var(--text-main)' : 'var(--text-muted)'
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ 
                    color: 'var(--text-muted)', 
                    lineHeight: 1.6,
                    opacity: currentStep === idx ? 1 : 0.8
                  }}>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* For Institutes Section */}
      <section id="institutes" className="section-padding" style={{ background: 'var(--bg-surface)', width: '100%', position: 'relative', borderTop: '1px solid var(--border-soft)' }}>
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="landing-title">Grow Your Institute with Us</h2>
            <p className="landing-subtitle">Reach thousands of targeted students and manage your admissions seamlessly.</p>
          </div>
          
          <div className="responsive-grid">
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ color: '#818cf8', marginBottom: '16px' }}><Users size={32} /></div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>Verified Listing</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Get your institute verified and build trust with authentic results and student reviews.</p>
            </div>
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ color: '#818cf8', marginBottom: '16px' }}><Zap size={32} /></div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>Lead Management</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Receive high-quality leads directly and manage them through our intuitive admin dashboard.</p>
            </div>
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ color: '#818cf8', marginBottom: '16px' }}><Star size={32} /></div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>Premium Branding</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Stand out from the competition with featured slots and prioritized search rankings.</p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('login')}
              style={{ 
                background: '#0f172a', color: 'white', border: 'none', 
                padding: '14px 32px', borderRadius: '50px', fontWeight: 600, 
                cursor: 'pointer', fontSize: '16px'
              }}
            >
              Register Your Institute
            </motion.button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section style={{ padding: '60px 20px', background: 'var(--bg-main)', borderBottom: '1px solid var(--border-soft)', width: '100%' }}>
        <div className="trust-grid container-max">
          <div className="trust-item">
            <div style={{ color: '#818cf8', background: 'rgba(79, 70, 229, 0.1)', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><Building2 size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>1,200+</div>
              <div style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Verified Partners</div>
            </div>
          </div>
          <div className="trust-item">
            <div style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><Users size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>150k+</div>
              <div style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Real Student Reviews</div>
            </div>
          </div>
          <div className="trust-item">
            <div style={{ color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><ShieldCheck size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>100% Free</div>
              <div style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Zero Hidden Charges</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-main), var(--bg-surface))', borderTop: '1px solid var(--border-soft)', textAlign: 'center', width: '100%' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="container-max">
          <BadgeCheck size={48} style={{ margin: '0 auto 24px', opacity: 0.8, color: 'var(--text-main)' }} />
          <h2 className="final-cta-title">Don't settle for less.</h2>
          <p className="landing-subtitle" style={{ color: 'var(--text-muted)' }}>
            Find the best coaching near you today. Get expert guidance and make the right choice for your career.
          </p>
          <button 
            onClick={() => navigate('login')}
            className="btn-interactive"
            style={{ 
              background: 'var(--primary)', color: 'white', border: 'none', 
              padding: '18px 40px', borderRadius: '50px', fontSize: '18px', fontWeight: 800, 
              cursor: 'pointer', boxShadow: 'var(--shadow-lg)',
              display: 'inline-flex', alignItems: 'center', gap: '8px'
            }}
          >
            Sign Up for Free <ArrowRight size={20} />
          </button>
        </motion.div>
      </section>
      
       {/* Recent Activity Toast */}
       <div style={{ 
         position: 'fixed', 
         bottom: '20px', 
         right: '20px', 
         display: 'flex', 
         flexDirection: 'column', 
         gap: '10px', 
         zIndex: 1000 
       }}>
         {recentActivity.map((activity, index) => (
           <motion.div
             key={index}
             initial={{ x: '100%', opacity: 0 }}
             animate={{ x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
             exit={{ x: '100%', opacity: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
             style={{
               background: 'var(--bg-card)',
               backdropFilter: 'blur(20px)',
               border: '1px solid var(--border-soft)',
               color: 'var(--text-main)',
               padding: '12px 16px',
               borderRadius: '12px',
               display: 'flex',
               alignItems: 'center',
               gap: '12px',
               maxWidth: '280px',
               fontSize: '14px',
               boxShadow: 'var(--shadow-lg)'
             }}
           >
             <MapPin size={18} color="var(--primary)" />
             <div>
               <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{activity.name}</div>
               <div style={{ opacity: 0.8, fontSize: '13px', color: 'var(--text-muted)' }}>
                 Just booked a demo in {activity.location} <span style={{ margin: '0 4px' }}>•</span> {activity.time}
               </div>
             </div>
           </motion.div>
         ))}
       </div>

       {/* Footer */}
       <footer style={{ background: 'var(--bg-surface)', padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px', borderTop: '1px solid var(--border-soft)' }}>
         <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '20px' }}>
           <button onClick={() => showToast('Privacy Policy coming soon!', 'info')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer', fontSize: '14px' }}>Privacy Policy</button>
           <button onClick={() => showToast('Terms of Service coming soon!', 'info')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer', fontSize: '14px' }}>Terms of Service</button>
           <button onClick={() => showToast('Contact Us feature coming soon!', 'info')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textDecoration: 'none', cursor: 'pointer', fontSize: '14px' }}>Contact Us</button>
         </div>
         &copy; {new Date().getFullYear()} Bridging.academy. All rights reserved.
       </footer>
    </div>
  )
}
