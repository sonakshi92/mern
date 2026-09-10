import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { services as fallbackServices, process } from '../data/content.js'

// --- Futuristic Reusable Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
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

const techCardVariant = {
  hidden: { opacity: 0, scale: 0.88, y: 30, filter: 'blur(6px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
}

export default function Home() {
  const [activeTab, setActiveTab] = useState(0)

  const interactiveFeatures = [
    { title: '⚡ High-Speed React Web Apps', desc: 'Sub-second load times built with modern React & Next.js architectures.' },
    { title: '📈 Automated SEO Dominance', desc: 'Structured data, speed optimization, & search engine strategy.' },
    { title: '🎨 Tailored Digital Branding', desc: 'Bespoke UI/UX design crafted to turn site visitors into loyal customers.' }
  ]

  return (
    <div style={{ background: '#05070a', color: '#f7f4ee', overflowX: 'hidden' }}>
      
      {/* 🚀 ALL-NEW HIGH-TECH / FUTURISTIC HERO SECTION */}
      <section 
        className="section--dark hero" 
        style={{ 
          position: 'relative', 
          overflow: 'hidden',
          padding: '8rem 0 6rem',
          minHeight: '88vh',
          display: 'flex',
          alignItems: 'center',
          background: 'radial-gradient(circle at 50% -20%, #171b26 0%, #05070a 80%)'
        }}
      >
        {/* Animated Cyber Grid Canvas */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}>
          <div style={{
            width: '100%',
            height: '100%',
            backgroundImage: `
              linear-gradient(to right, rgba(240, 215, 142, 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(240, 215, 142, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Ambient Pulsing Gold Glow Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '5%',
            left: '30%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 154, 63, 0.3) 0%, rgba(0,0,0,0) 70%)',
            pointerEvents: 'none',
            filter: 'blur(80px)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 3, width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }}>
            
            {/* HERO LEFT: Main Copy & Dynamic Call To Action */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.3 }}
              variants={staggerContainer}
            >
              {/* Dynamic Live Status Tag */}
              <motion.div 
                variants={fadeInUp}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.4rem 1rem',
                  borderRadius: '30px',
                  background: 'rgba(240, 215, 142, 0.08)',
                  border: '1px solid rgba(240, 215, 142, 0.3)',
                  backdropFilter: 'blur(10px)',
                  marginBottom: '1.5rem'
                }}
              >
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10B981',
                  boxShadow: '0 0 10px #10B981'
                }} />
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f0d78e', letterSpacing: '0.05em' }}>
                  AVAILABLE FOR NEW PROJECTS • 2026
                </span>
              </motion.div>

              {/* Holographic Animated Heading */}
              <motion.h1 
                variants={fadeInUp}
                style={{ 
                  fontSize: 'clamp(2.8rem, 4.5vw, 4.2rem)', 
                  lineHeight: 1.08, 
                  fontWeight: 900, 
                  letterSpacing: '-0.02em',
                  marginBottom: '1.5rem' 
                }}
              >
                Crafting <br />
                <span style={{ 
                  background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 50%, #ffffff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 20px rgba(240,215,142,0.3))'
                }}>
                  Next-Gen Digital
                </span><br />
                Experiences.
              </motion.h1>

              <motion.p variants={fadeInUp} style={{ fontSize: '1.15rem', opacity: 0.85, lineHeight: 1.6, maxWidth: '54ch', marginBottom: '2.5rem' }}>
                We blend futuristic UI design, cutting-edge web development, and search optimization to turn ambitious ideas into market-dominating brands.
              </motion.p>

              {/* Action Buttons */}
              <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link 
                    to="/contact" 
                    className="btn btn--gold" 
                    style={{ 
                      padding: '1.1rem 2.2rem', 
                      fontSize: '1.02rem', 
                      boxShadow: '0 0 35px rgba(201, 154, 63, 0.5)',
                      borderRadius: '12px'
                    }}
                  >
                    🚀 Launch Your Project
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link 
                    to="/services" 
                    className="btn btn--outline" 
                    style={{ 
                      padding: '1.1rem 2rem', 
                      fontSize: '1.02rem', 
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.02)',
                      borderColor: 'rgba(255,255,255,0.15)'
                    }}
                  >
                    Explore Capabilities ➔
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* HERO RIGHT: Interactive Cyber Dashboard Hub */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative' }}
            >
              {/* Outer Glow Shield */}
              <div style={{
                borderRadius: '24px',
                padding: '1.8rem',
                background: 'rgba(15, 18, 26, 0.7)',
                border: '1px solid rgba(240, 215, 142, 0.25)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 25px 60px -10px rgba(0,0,0,0.8), 0 0 30px rgba(201,154,63,0.15)'
              }}>
                {/* Console Top Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#f0d78e', fontFamily: 'monospace', opacity: 0.8 }}>
                    // APEX_CORE_ENGINE_v2.6
                  </span>
                </div>

                {/* Interactive Feature Selectors */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {interactiveFeatures.map((feat, idx) => (
                    <motion.div
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      whileHover={{ scale: 1.02 }}
                      style={{
                        padding: '1rem 1.2rem',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        background: activeTab === idx ? 'rgba(240, 215, 142, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                        border: `1px solid ${activeTab === idx ? '#f0d78e' : 'rgba(255, 255, 255, 0.06)'}`,
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <h4 style={{ margin: 0, fontSize: '0.98rem', color: activeTab === idx ? '#f0d78e' : '#f7f4ee', fontWeight: 700 }}>
                        {feat.title}
                      </h4>
                      {activeTab === idx && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                          style={{ margin: '0.5rem 0 0', fontSize: '0.86rem', opacity: 0.8, lineHeight: 1.5 }}
                        >
                          {feat.desc}
                        </motion.p>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Cyber Stat Floating Footer */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f0d78e' }}>99.9%</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>Performance Grade</div>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.8rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f0d78e' }}>100%</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>SEO Optimized</div>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 🛠️ Services Preview Section */}
      <section className="section" style={{ position: 'relative', background: '#0a0d14' }}>
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            variants={fadeInUp}
          >
            <div className="eyebrow-rule">
              <span className="eyebrow-rule__label" style={{ color: '#f0d78e', fontWeight: 600 }}>WHAT WE DO</span>
              <span className="eyebrow-rule__line" />
            </div>
            <h2 style={{ marginBottom: '2.5rem', fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>Everything your business needs online</h2>
          </motion.div>

          <motion.div 
            className="grid grid--3"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.1 }}
            variants={staggerContainer}
            style={{ gap: '1.8rem' }}
          >
            {fallbackServices.slice(0, 6).map((s) => (
              <motion.div 
                className="card" 
                key={s.id}
                variants={techCardVariant}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  borderColor: 'rgba(240, 215, 142, 0.5)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 25px rgba(201,154,63,0.25)',
                  transition: { duration: 0.25 } 
                }}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '2rem',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, rgba(240, 215, 142, 0.6), transparent)'
                }} />
                <h3 style={{ color: '#f7f4ee', fontSize: '1.2rem', marginBottom: '0.8rem' }}>{s.name}</h3>
                <p style={{ opacity: 0.78, fontSize: '0.95rem', lineHeight: 1.6 }}>{s.blurb}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ⚙️ Process Track Section */}
      <section className="section" style={{ background: '#07090e', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            variants={fadeInUp}
          >
            <div className="eyebrow-rule">
              <span className="eyebrow-rule__label" style={{ color: '#f0d78e', fontWeight: 600 }}>HOW WE WORK</span>
              <span className="eyebrow-rule__line" />
            </div>
            <h2 style={{ marginBottom: '2.5rem', fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>A proven, transparent process</h2>
          </motion.div>
          
          <motion.div 
            className="process-track"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.15 }}
            variants={staggerContainer}
          >
            {process.map((p) => (
              <motion.div
                className="process-track__step"
                key={p.step}
                variants={techCardVariant}
                whileHover={{ y: -6, scale: 1.03 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '1.8rem',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <motion.div 
                  className="process-track__num" 
                  whileHover={{ scale: 1.25, rotate: 6 }}
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: '#f0d78e',
                    marginBottom: '0.8rem',
                    textShadow: '0 0 10px rgba(240, 215, 142, 0.4)'
                  }}
                >
                  0{p.step}
                </motion.div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: '#f7f4ee' }}>{p.title}</h3>
                <p style={{ fontSize: '0.92rem', opacity: 0.8, lineHeight: 1.5, margin: 0 }}>{p.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ⚡ Futuristic Call-To-Action (CTA) */}
      <section className="section--dark section" style={{ textAlign: 'center', background: 'radial-gradient(circle at 50% 50%, #171b26 0%, #05070a 100%)', padding: '7rem 0' }}>
        <motion.div 
          className="container"
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={staggerContainer}
          style={{ maxWidth: '750px' }}
        >
          <motion.h2 variants={fadeInUp} style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 800 }}>
            Let's build something <span style={{ color: '#f0d78e' }}>amazing</span> together
          </motion.h2>
          <motion.p variants={fadeInUp} style={{ margin: '1rem auto 2.5rem', fontSize: '1.15rem', opacity: 0.85 }}>
            Free consultation. Transparent pricing. 30-day support after launch.
          </motion.p>
          <motion.div variants={fadeInUp} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link to="/contact" className="btn btn--gold" style={{ boxShadow: '0 0 35px rgba(201, 154, 63, 0.6)', padding: '1rem 2.5rem', fontSize: '1.05rem' }}>
              Start your project
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </div>
  )
}