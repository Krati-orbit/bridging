import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, CheckCircle2, ShieldCheck, ArrowRight, Star, GraduationCap, Building2, BookX, Zap, Users, Crosshair, BadgeCheck } from 'lucide-react'
import type { Page } from '../App'

interface LandingPageProps {
  navigate: (page: Page) => void;
}

export default function LandingPage({ navigate }: LandingPageProps) {
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizStep, setQuizStep] = useState(0)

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
    <div className="landing-layout" style={{ background: '#f8fafc', minHeight: '100vh', width: '100%', flex: 1, fontFamily: 'Inter, sans-serif' }}>
      <style>
        {`
          .landing-title { font-size: clamp(36px, 8vw, 56px); line-height: 1.15; font-weight: 900; color: #0f172a; margin-bottom: 24px; letter-spacing: -1px; }
          .landing-subtitle { font-size: clamp(16px, 4vw, 18px); color: #64748b; line-height: 1.6; margin-bottom: 40px; max-width: 800px; margin-left: auto; margin-right: auto; }
          .section-padding { padding: 100px 20px; }
          .header-nav a { display: none; }
          .header-padding { padding: 16px 16px; width: 100%; box-sizing: border-box; }
          .trust-grid { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 32px; }
          .trust-item { display: flex; align-items: center; gap: 16px; justify-content: flex-start; width: 100%; }
          .final-cta-padding { padding: 120px 20px; }
          .final-cta-title { font-size: clamp(32px, 8vw, 48px); font-weight: 900; margin-bottom: 24px; line-height: 1.1; }
          .responsive-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; width: 100%; }
          .quiz-card { padding: 32px; border-radius: 24px; }
          .container-max { max-width: 1200px; margin: 0 auto; width: 100%; }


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
          }
        `}
      </style>
      
      {/* Sticky Header */}
      <header className="header-padding" style={{
        position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(0,0,0,0.05)',
        padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '20px', color: '#0f172a' }}>
          <div style={{ background: '#4f46e5', color: 'white', padding: '6px', borderRadius: '8px' }}>
            <MapPin size={20} />
          </div>
          CoachingFinder
        </div>
        <nav className="header-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <a href="#how-it-works" style={{ color: '#475569', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>How it Works</a>
          <a href="#institutes" style={{ color: '#475569', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>For Institutes</a>
          <button 
            onClick={() => navigate('login')}
            style={{ 
              background: '#4f46e5', color: 'white', border: 'none', 
              padding: '10px 20px', borderRadius: '50px', fontWeight: 600, 
              cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(79, 70, 229, 0.3)'
            }}
          >
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="section-padding" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden', width: '100%' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, rgba(248, 250, 252, 0) 70%)', zIndex: 0 }} />
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(79, 70, 229, 0.1)', color: '#4f46e5', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, marginBottom: '24px' }}>
            <Star size={16} fill="#4f46e5" /> India's #1 Coaching Discovery Platform
          </motion.div>
          <motion.h1 variants={fadeUp} className="landing-title">
            Finding the Right Coaching <br/>shouldn't be a <span style={{ color: '#4f46e5' }}>Struggle.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="landing-subtitle">
            Compare verified institutes in your area, book free demo classes, and secure your future with India's most trusted coaching portal.
          </motion.p>
          <motion.div variants={fadeUp}>
            {!showQuiz ? (
              <button 
                onClick={() => setShowQuiz(true)}
                style={{ 
                  background: '#4f46e5', color: 'white', border: 'none', 
                  padding: '16px 32px', borderRadius: '50px', fontSize: '18px', fontWeight: 700, 
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px',
                  boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)', transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Start Discovery <ArrowRight size={20} />
              </button>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="quiz-card"
                style={{ background: 'white', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}
              >
                <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px', fontWeight: 600 }}>Step {quizStep + 1} of 2</div>
                <h3 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '20px', fontWeight: 700 }}>{quizSteps[quizStep].question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {quizSteps[quizStep].options.map((opt, i) => (
                    <button 
                      key={i} 
                      onClick={handleNextQuiz}
                      style={{ background: '#f1f5f9', border: '1px solid transparent', padding: '16px', borderRadius: '12px', textAlign: 'left', fontWeight: 500, color: '#334155', cursor: 'pointer', transition: 'all 0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.background = '#e0e7ff'; e.currentTarget.style.borderColor = '#4f46e5'; e.currentTarget.style.color = '#4f46e5' }}
                      onMouseOut={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = '#334155' }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Problem vs Solution */}
      <section className="section-padding" style={{ background: 'white', width: '100%' }}>
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="landing-title" style={{ marginBottom: '16px' }}>The Old Way vs The Smart Way</h2>
            <p className="landing-subtitle">Stop wasting time wandering through the streets.</p>
          </div>
          
          <div className="responsive-grid">
            {/* Old Way */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '24px', padding: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#ef4444', marginBottom: '24px', fontSize: '20px', fontWeight: 700 }}>
                <BookX size={28} /> Finding Coaching Today
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#7f1d1d', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px' }}>✕</div> Manual visits to multiple centers</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px' }}>✕</div> Confusing and hidden fee structures</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px' }}>✕</div> Fake testimonials and inflated results</li>
                <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '2px' }}>✕</div> Making decisions based purely on ads</li>
              </ul>
            </motion.div>

            {/* Smart Way */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ background: '#eef2ff', border: '1px solid #a5b4fc', borderRadius: '24px', padding: '40px', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-16px', right: '32px', background: '#4f46e5', color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>OUR APPROACH</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4f46e5', marginBottom: '24px', fontSize: '20px', fontWeight: 700 }}>
                <Zap size={28} /> With CoachingFinder
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#3730a3', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#4f46e5" /> Verified institutes & authentic reviews</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#4f46e5" /> Side-by-side fee & faculty comparison</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#4f46e5" /> One-click free demo class booking</li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><CheckCircle2 size={20} color="#4f46e5" /> Data-backed recommendations</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="section-padding" style={{ background: '#0f172a', color: 'white', width: '100%' }}>
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="landing-title" style={{ color: 'white', marginBottom: '16px' }}>Discover Excellence in 3 Steps</h2>
            <p className="landing-subtitle" style={{ color: '#94a3b8' }}>Your dream score is just a few clicks away.</p>
          </div>

          <div className="responsive-grid">
            {[
              { icon: <Search size={32} />, title: "1. Search", desc: "Enter your area and academic goals. We scan our extensive database of top-tier institutes." },
              { icon: <Crosshair size={32} />, title: "2. Compare", desc: "Evaluate options side-by-side. Compare fees, faculty experience, past results, and genuine student reviews." },
              { icon: <GraduationCap size={32} />, title: "3. Book & Learn", desc: "Secure your seat for a free demo class instantly without any upfront payment or hassle." }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: idx * 0.2, duration: 0.6 } } }}
                style={{ 
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', 
                  padding: '40px 32px', borderRadius: '24px', backdropFilter: 'blur(10px)', textAlign: 'center' 
                }}
              >
                <div style={{ background: '#4f46e5', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'white' }}>
                  {step.icon}
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>{step.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section style={{ padding: '60px 20px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', width: '100%' }}>
        <div className="trust-grid container-max">
          <div className="trust-item">
            <div style={{ color: '#4f46e5', background: '#e0e7ff', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><Building2 size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>1,200+</div>
              <div style={{ color: '#64748b', fontWeight: 500 }}>Verified Partners</div>
            </div>
          </div>
          <div className="trust-item">
            <div style={{ color: '#10b981', background: '#d1fae5', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><Users size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>150k+</div>
              <div style={{ color: '#64748b', fontWeight: 500 }}>Real Student Reviews</div>
            </div>
          </div>
          <div className="trust-item">
            <div style={{ color: '#f59e0b', background: '#fef3c7', padding: '16px', borderRadius: '50%', flexShrink: 0 }}><ShieldCheck size={32} /></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>100% Free</div>
              <div style={{ color: '#64748b', fontWeight: 500 }}>Zero Hidden Charges</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-padding" style={{ background: '#4f46e5', color: 'white', textAlign: 'center', width: '100%' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="container-max">
          <BadgeCheck size={48} style={{ margin: '0 auto 24px', opacity: 0.8 }} />
          <h2 className="final-cta-title">Don't settle for less.</h2>
          <p className="landing-subtitle" style={{ color: '#e0e7ff' }}>
            Find the best coaching near you today. Get expert guidance and make the right choice for your career.
          </p>
          <button 
            onClick={() => navigate('login')}
            style={{ 
              background: 'white', color: '#4f46e5', border: 'none', 
              padding: '18px 40px', borderRadius: '50px', fontSize: '18px', fontWeight: 800, 
              cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', transition: 'transform 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: '8px'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Sign Up for Free <ArrowRight size={20} />
          </button>
        </motion.div>
      </section>
      
      {/* Footer */}
      <footer style={{ background: '#0f172a', padding: '40px 20px', textAlign: 'center', color: '#475569', fontSize: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '20px' }}>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms of Service</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Contact Us</a>
        </div>
        &copy; {new Date().getFullYear()} CoachingFinder. All rights reserved.
      </footer>
    </div>
  )
}
