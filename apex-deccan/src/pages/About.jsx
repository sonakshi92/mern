import { useState } from 'react'
import { motion } from 'framer-motion'
import { process } from '../data/content.js'

// --- Futuristic Motion Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 35, filter: 'blur(8px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
}

const cyberCardVariant = {
  hidden: { opacity: 0, scale: 0.9, y: 25 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } 
  }
}

const highlights = [
  { icon: '🎨', title: 'Bespoke UI/UX Engineering', detail: 'Pixel-perfect, ultra-responsive web interfaces tailored to your visual identity.' },
  { icon: '⚡', title: 'Sub-Second Speeds', detail: 'Architected with modern React frameworks for rapid load times & zero lag.' },
  { icon: '🚀', title: 'Automated SEO Dominance', detail: 'Structured schema and search optimizations built directly into the codebase.' },
  { icon: '🛡️', title: 'Enterprise Security & Care', detail: 'Dedicated post-launch monitoring, routine updates, and continuous maintenance.' },
  { icon: '⭐', title: 'Guaranteed Client Success', detail: 'Tailored digital strategies designed to overdeliver on market impact.' },
  { icon: '💎', title: 'Transparent Investment Value', detail: 'Tier-one web architecture delivered at competitive digital agency rates.' },
]

export default function About() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div style={{ background: '#05070a', color: '#f7f4ee', overflowX: 'hidden' }}>
      
      {/* 🚀 HERO / ABOUT INTRO SECTION */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden', padding: '7rem 0 5rem' }}>
        
        {/* Futuristic Grid Canvas */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none' }}>
          <div style={{
            width: '100%',
            height: '100%',
            backgroundImage: `
              linear-gradient(to right, rgba(240, 215, 142, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(240, 215, 142, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '45px 45px'
          }} />
        </div>

        {/* Pulsing Gold Glow Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-5%',
            left: '-5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 154, 63, 0.25) 0%, rgba(0,0,0,0) 70%)',
            pointerEvents: 'none',
            filter: 'blur(70px)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            
            {/* Left: Core Narrative */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Live Badge */}
              <motion.div 
                variants={fadeInUp}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: '20px',
                  background: 'rgba(240, 215, 142, 0.08)',
                  border: '1px solid rgba(240, 215, 142, 0.25)',
                  backdropFilter: 'blur(10px)',
                  marginBottom: '1.2rem'
                }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f0d78e', letterSpacing: '0.08em' }}>
                  // ABOUT APEX DECCAN DIGITAL
                </span>
              </motion.div>

              <motion.h1 
                variants={fadeInUp}
                style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 900 }}
              >
                Architecting your vision into the{' '}
                <span style={{ 
                  background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 50%, #ffffff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 15px rgba(240,215,142,0.25))'
                }}>
                  digital matrix
                </span>
              </motion.h1>

              <motion.p variants={fadeInUp} style={{ fontSize: '1.1rem', lineHeight: 1.65, opacity: 0.85, marginBottom: '1.2rem' }}>
                At Apex Deccan Digital, we empower ambitious enterprises and high-growth startups with modern, scalable, and conversion-focused web solutions. From custom React engineering to automated SEO, we turn complex challenges into sleek digital products.
              </motion.p>

              <motion.p variants={fadeInUp} style={{ fontSize: '1.02rem', lineHeight: 1.6, opacity: 0.7 }}>
                Our philosophy balances futuristic aesthetics with high-performance code, ensuring every project is built for maximum speed, security, and search engine authority.
              </motion.p>
            </motion.div>

            {/* Right: Live Core Stats Console */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'rgba(15, 18, 26, 0.65)',
                border: '1px solid rgba(240, 215, 142, 0.2)',
                borderRadius: '20px',
                padding: '2rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.8rem' }}>
                <span style={{ fontSize: '0.82rem', color: '#f0d78e', fontFamily: 'monospace' }}>
                  // SYSTEM_METRICS_REPORT
                </span>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.35)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f0d78e' }}>100%</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.2rem' }}>Client Satisfaction</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.35)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f0d78e' }}>&lt;1s</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.2rem' }}>Avg Load Latency</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.35)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f0d78e' }}>24/7</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.2rem' }}>System Uptime Care</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.35)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f0d78e' }}>SEO+</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.2rem' }}>Engineered Ranking</div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Highlights Grid with Holographic Glow */}
          <motion.div 
            className="grid grid--3" 
            style={{ marginTop: '4.5rem', gap: '1.8rem' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            {highlights.map((h) => (
              <motion.div 
                key={h.title}
                variants={cyberCardVariant}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  borderColor: 'rgba(240, 215, 142, 0.45)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 25px rgba(201,154,63,0.2)',
                  transition: { duration: 0.25 } 
                }}
                style={{ 
                  padding: '2rem',
                  borderRadius: '16px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(12px)'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, rgba(240, 215, 142, 0.5), transparent)'
                }} />
                <div style={{ fontSize: '2rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 8px rgba(240,215,142,0.3))' }}>{h.icon}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: '#f7f4ee' }}>
                  {h.title}
                </h3>
                <p style={{ fontSize: '0.92rem', opacity: 0.75, lineHeight: 1.6, margin: 0 }}>
                  {h.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ⚙️ INTERACTIVE FUTURISTIC PROCESS TRACK SECTION */}
      <section 
        className="section" 
        style={{ 
          background: '#080a10', 
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          position: 'relative',
          padding: '6.5rem 0'
        }}
      >
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
          >
            <div className="eyebrow-rule">
              <span className="eyebrow-rule__label" style={{ color: '#f0d78e', fontWeight: 600 }}>SYSTEM WORKFLOW</span>
              <span className="eyebrow-rule__line" />
            </div>
            <h2 style={{ marginBottom: '2.8rem', fontSize: 'clamp(2rem, 3.2vw, 2.8rem)', fontWeight: 800 }}>
              A proven, transparent 6-step architecture
            </h2>
          </motion.div>

          <motion.div 
            className="process-track"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            style={{ gap: '1.2rem' }}
          >
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                variants={cyberCardVariant}
                onClick={() => setActiveStep(i)}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                style={{
                  background: activeStep === i ? 'rgba(240, 215, 142, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${activeStep === i ? '#f0d78e' : 'rgba(255, 255, 255, 0.08)'}`,
                  borderRadius: '16px',
                  padding: '1.8rem',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  boxShadow: activeStep === i ? '0 0 25px rgba(201,154,63,0.18)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    style={{ 
                      fontWeight: 900,
                      color: '#f0d78e',
                      fontSize: '1.3rem',
                      fontFamily: 'monospace',
                      textShadow: '0 0 10px rgba(240, 215, 142, 0.4)'
                    }}
                  >
                    0{p.step}
                  </motion.div>
                  <span style={{ fontSize: '0.75rem', opacity: 0.5, fontFamily: 'monospace' }}>STEP_0{p.step}</span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: '#f7f4ee' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.78, lineHeight: 1.5, margin: 0 }}>{p.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  )
}