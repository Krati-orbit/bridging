import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, CheckCircle2, ShieldCheck, ArrowRight, Star, GraduationCap, Building2, BookX, Zap, Users, Crosshair, BadgeCheck } from 'lucide-react'
import Lottie from 'lottie-react'
import type { Page } from '../App'
import { FloatingElements } from '../components/FloatingElements'

interface LandingPageProps {
  navigate: (page: Page) => void;
}

export default function LandingPage({ navigate }: LandingPageProps) {
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizStep, setQuizStep] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [typewriterText, setTypewriterText] = useState('')
  const [typewriterIndex, setTypewriterIndex] = useState(0)
  const [typewriterCycle, setTypewriterCycle] = useState(0)
  const [recentActivity, setRecentActivity] = useState<Array<{name: string; location: string; time: string}>>([])
  const headlines = ['Physics', 'IIT-JEE', 'NEET', 'UPSC']

  // Typewriter Effect
  useEffect(() => {
    if (typewriterIndex < headlines[typewriterCycle].length) {
      setTimeout(() => {
        setTypewriterText(prev => prev + headlines[typewriterCycle][typewriterIndex]);
        setTypewriterIndex(prev => prev + 1);
      }, 100);
    } else {
      // Wait a bit before deleting
      setTimeout(() => {
        if (typewriterIndex > 0) {
          setTypewriterText(prev => prev.slice(0, -1));
          setTypewriterIndex(prev => prev - 1);
        } else {
          // Move to next headline
          setTypewriterCycle(prev => (prev + 1) % headlines.length);
          setTypewriterIndex(0);
        }
      }, 1500);
    }
  }, [typewriterIndex, typewriterCycle, typewriterText]);

  // Recent Activity Toast (simulated)
  useEffect(() => {
    const locations = ['Agra', 'Delhi', 'Jaipur', 'Lucknow', 'Kanpur', 'Allahabad'];
    const names = ['Rahul Sharma', 'Priya Gupta', 'Amit Singh', 'Sneha Patel', 'Vikram Yadav', 'Ananya Reddy'];
    
    const generateActivity = () => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      const minutesAgo = Math.floor(Math.random() * 30) + 1;
      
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
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: '#4338ca' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('login')}
            style={{ 
              background: '#4f46e5', color: 'white', border: 'none', 
              padding: '10px 24px', borderRadius: '50px', fontWeight: 600, 
              cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(79, 70, 229, 0.3)'
            }}
          >
            Get Started
          </motion.button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="section-padding" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden', width: '100%' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, rgba(248, 250, 252, 0) 70%)', zIndex: 0 }} />
        {/* Interactive Floating Stickers */}
        <FloatingElements />

        
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(79, 70, 229, 0.1)', color: '#4f46e5', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, marginBottom: '24px' }}>
            <Star size={16} fill="#4f46e5" /> India's #1 Coaching Discovery Platform
          </motion.div>
          
          {/* Typewriter Effect Headline */}
          <motion.h1 variants={fadeUp} className="landing-title" style={{ position: 'relative', display: 'inline-block' }}>
            Finding the Right Coaching <br/>shouldn't be a <span style={{ color: '#4f46e5' }}>{typewriterText}</span>.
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
                  background: '#4f46e5', color: 'white', border: 'none', 
                  padding: '16px 32px', borderRadius: '50px', fontSize: '18px', fontWeight: 700, 
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px',
                  boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)'
                }}
              >
                Start Discovery <ArrowRight size={20} />
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="quiz-card"
                style={{
                  background: 'rgba(255, 255, 255, 0.8)' ,
                  backdropFilter: 'blur(20px)' ,
                  border: '1px solid rgba(255, 255, 255, 0.2)' ,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.08)' ,
                  maxWidth: '400px' ,
                  margin: '0 auto' ,
                  textAlign: 'left' ,
                  borderRadius: '24px'
                }}
              >
                {/* Glassmorphism Effect on Quiz Card */}
                <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px', fontWeight: 600 }}>Step {quizStep + 1} of 2</div>
                <h3 style={{ fontSize: '20px', color: '#0f172a', marginBottom: '20px', fontWeight: 700 }}>{quizSteps[quizStep].question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {quizSteps[quizStep].options.map((opt, i) => (
                    <motion.button 
                      key={i} 
                      whileHover={{ scale: 1.02, x: 5, backgroundColor: 'rgba(224, 231, 255, 0.9)', borderColor: '#4f46e5', color: '#4f46e5' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNextQuiz}
                      style={{ 
                        background: 'rgba(241, 245, 249, 0.8)', 
                        backdropFilter: 'blur(10px)',
                        border: '1px solid transparent', 
                        padding: '16px', 
                        borderRadius: '12px', 
                        textAlign: 'left', 
                        fontWeight: 500, 
                        color: '#334155', 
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
                    background: `rgba(255,255,255,${currentStep === idx ? 0.08 : 0.03})`, 
                    border: `1px solid rgba(255,255,255,${currentStep === idx ? 0.3 : 0.1})`, 
                    borderRadius: '24px', 
                    padding: '40px 32px', 
                    backdropFilter: 'blur(10px)', 
                    textAlign: 'center',
                    boxShadow: `${currentStep === idx ? '0 0 30px rgba(79, 70, 229, 0.4)' : 'none'}`,
                    transition: 'all 0.4s ease'
                  }}
                >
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
                  
                  {/* Lottie Animation safety check */}
                  {currentStep === idx && typeof step.lottieUrl === 'object' && (
                    <Lottie 
                      animationData={step.lottieUrl} 
                      loop 
                      autoplay 
                      style={{ 
                        width: 80, 
                        height: 80, 
                        margin: '16px auto' 
                      }} 
                    />
                  )}
                  
                  <h3 style={{ 
                    fontSize: '22px', 
                    fontWeight: 700, 
                    marginBottom: '12px',
                    color: `${currentStep === idx ? 'white' : '#94a3b8'}`
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ 
                    color: '#94a3b8', 
                    lineHeight: 1.6,
                    opacity: `${currentStep === idx ? 1 : 0.8}`
                  }}>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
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
               background: 'rgba(15, 23, 42, 0.9)',
               backdropFilter: 'blur(20px)',
               border: '1px solid rgba(255, 255, 255, 0.1)',
               color: '#e2e8f0',
               padding: '12px 16px',
               borderRadius: '12px',
               display: 'flex',
               alignItems: 'center',
               gap: '12px',
               maxWidth: '280px',
               fontSize: '14px',
               boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
             }}
           >
             <MapPin size={18} color="#10b981" />
             <div>
               <div style={{ fontWeight: 600, color: 'white' }}>{activity.name}</div>
               <div style={{ opacity: 0.8, fontSize: '13px' }}>
                 Just booked a demo in {activity.location} <span style={{ margin: '0 4px' }}>•</span> {activity.time}
               </div>
             </div>
           </motion.div>
         ))}
       </div>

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
