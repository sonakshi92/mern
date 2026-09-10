import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { fetchPricing } from '../data/api.js'
import { pricing as fallbackPricing } from '../data/content.js'

// --- Motion Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const cyberCardVariant = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
  }
}

export default function Pricing() {
  const [rows, setRows] = useState(fallbackPricing)
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'table'
  const [hoveredIndex, setHoveredIndex] = useState(null)

  useEffect(() => {
    fetchPricing(fallbackPricing).then(setRows)
  }, [])

  return (
    <div style={{ background: '#05070a', color: '#f7f4ee', overflowX: 'hidden', minHeight: '100vh', position: 'relative' }}>
      
      {/* 🚀 Background Cyber Grid */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none' }}>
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

      {/* Ambient Pulsing Glow Orb */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.12, 0.3, 0.12],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 154, 63, 0.22) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(90px)',
          zIndex: 0
        }}
      />

      <section className="section" style={{ position: 'relative', zIndex: 2, padding: '7rem 0 5rem' }}>
        <div className="container">
          
          {/* Header Block */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            style={{ maxWidth: '780px', marginBottom: '3rem' }}
          >
            {/* Live Indicator Badge */}
            <motion.div 
              variants={fadeInUp}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '20px',
                background: 'rgba(240, 215, 142, 0.08)',
                border: '1px solid rgba(240, 215, 142, 0.25)',
                backdropFilter: 'blur(10px)',
                marginBottom: '1.2rem'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f0d78e', letterSpacing: '0.08em', fontFamily: 'monospace' }}>
                // TRANSPARENT_PRICING_MATRIX
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)', lineHeight: 1.1, marginBottom: '1.2rem', fontWeight: 900 }}
            >
              Scalable investment for{' '}
              <span style={{ 
                background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 50%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 15px rgba(240,215,142,0.25))'
              }}>
                maximum digital impact
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} style={{ fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.8 }}>
              No hidden charges. Every tier includes a free initial consultation, zero lock-in contracts, and 30 days of post-launch technical care.
            </motion.p>
          </motion.div>

          {/* View Switcher Toggle Controls */}
          <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{
              display: 'inline-flex',
              padding: '0.3rem',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '0.45rem 1.1rem',
                  borderRadius: '8px',
                  background: viewMode === 'grid' ? 'rgba(240, 215, 142, 0.15)' : 'transparent',
                  border: viewMode === 'grid' ? '1px solid #f0d78e' : '1px solid transparent',
                  color: viewMode === 'grid' ? '#f0d78e' : 'rgba(255,255,255,0.6)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontFamily: 'monospace',
                  transition: 'all 0.25s ease'
                }}
              >
                [❖ GRID VIEW]
              </button>
              <button
                onClick={() => setViewMode('table')}
                style={{
                  padding: '0.45rem 1.1rem',
                  borderRadius: '8px',
                  background: viewMode === 'table' ? 'rgba(240, 215, 142, 0.15)' : 'transparent',
                  border: viewMode === 'table' ? '1px solid #f0d78e' : '1px solid transparent',
                  color: viewMode === 'table' ? '#f0d78e' : 'rgba(255,255,255,0.6)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontFamily: 'monospace',
                  transition: 'all 0.25s ease'
                }}
              >
                [☰ MATRIX VIEW]
              </button>
            </div>
          </div>

          {/* Content Switcher */}
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              /* ❖ Holographic Grid Cards View */
              <motion.div 
                key="grid"
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 10 }}
                variants={staggerContainer}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.8rem'
                }}
              >
                {rows.map((row, index) => (
                  <motion.div
                    key={row.service}
                    variants={cyberCardVariant}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    whileHover={{ 
                      y: -10, 
                      scale: 1.02,
                      borderColor: 'rgba(240, 215, 142, 0.5)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 25px rgba(201,154,63,0.2)'
                    }}
                    style={{
                      background: 'rgba(12, 15, 23, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '20px',
                      padding: '2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backdropFilter: 'blur(16px)',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'border-color 0.3s ease'
                    }}
                  >
                    {/* Top Glow Accent */}
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: hoveredIndex === index 
                        ? 'linear-gradient(90deg, transparent, #f0d78e, transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
                    }} />

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '0.75rem', opacity: 0.5, fontFamily: 'monospace' }}>
                          TIER_0{index + 1}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#10B981', fontFamily: 'monospace' }}>
                          AVAILABLE
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.8rem' }}>
                        {row.service}
                      </h3>

                      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                        <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#f0d78e' }}>
                          {row.price}
                        </span>
                      </div>

                      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.2rem', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '0.78rem', color: '#f0d78e', fontFamily: 'monospace', letterSpacing: '0.05em', display: 'block', marginBottom: '0.6rem' }}>
                          INCLUDED ARCHITECTURE:
                        </span>
                        <p style={{ fontSize: '0.92rem', opacity: 0.8, lineHeight: 1.6, margin: 0 }}>
                          {row.includes}
                        </p>
                      </div>
                    </div>

                    <Link to="/contact" style={{ textDecoration: 'none' }}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          width: '100%',
                          padding: '0.85rem',
                          borderRadius: '12px',
                          background: hoveredIndex === index 
                            ? 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 100%)' 
                            : 'rgba(255, 255, 255, 0.05)',
                          border: hoveredIndex === index ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                          color: hoveredIndex === index ? '#05070a' : '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        Select Tier & Direct Link →
                      </motion.button>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* ☰ Cyber Matrix Table View */
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                style={{
                  background: 'rgba(12, 15, 23, 0.7)',
                  border: '1px solid rgba(240, 215, 142, 0.2)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                }}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1fr 2fr 0.8fr',
                  padding: '1.2rem 1.8rem',
                  background: 'rgba(240, 215, 142, 0.05)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  color: '#f0d78e',
                  fontFamily: 'monospace',
                  letterSpacing: '0.05em'
                }}>
                  <span>SERVICE</span>
                  <span>STARTING PRICE</span>
                  <span>INCLUDED ARCHITECTURE</span>
                  <span style={{ textAlign: 'right' }}>ACTION</span>
                </div>

                {rows.map((row, index) => (
                  <motion.div
                    key={row.service}
                    whileHover={{ background: 'rgba(240, 215, 142, 0.05)' }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.2fr 1fr 2fr 0.8fr',
                      padding: '1.4rem 1.8rem',
                      borderBottom: index === rows.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'background 0.2s ease'
                    }}
                  >
                    <span style={{ fontWeight: 700, color: '#ffffff', fontSize: '1rem' }}>{row.service}</span>
                    <span style={{ fontWeight: 800, color: '#f0d78e', fontSize: '1.1rem' }}>{row.price}</span>
                    <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5 }}>{row.includes}</span>
                    <div style={{ textAlign: 'right' }}>
                      <Link to="/contact">
                        <button style={{
                          padding: '0.5rem 0.9rem',
                          borderRadius: '8px',
                          background: 'rgba(240, 215, 142, 0.1)',
                          border: '1px solid rgba(240, 215, 142, 0.3)',
                          color: '#f0d78e',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}>
                          Deploy →
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Action Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ 
              marginTop: '4rem', 
              textAlign: 'center',
              padding: '3rem 2rem',
              background: 'rgba(15, 18, 26, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '24px',
              backdropFilter: 'blur(12px)'
            }}
          >
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.8rem' }}>Need a custom tailored solution?</h2>
            <p style={{ opacity: 0.75, maxWidth: '600px', margin: '0 auto 1.8rem', fontSize: '1rem' }}>
              Have enterprise requirements, custom microservice architecture, or specific integrations? Let's design a custom scope together.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(201, 154, 63, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="btn btn--gold"
                style={{
                  padding: '1rem 2.2rem',
                  fontSize: '1rem',
                  fontWeight: 800,
                  borderRadius: '12px',
                  background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 100%)',
                  border: 'none',
                  color: '#05070a',
                  cursor: 'pointer'
                }}
              >
                Request Custom Consultation 🚀
              </motion.button>
            </Link>
          </motion.div>

        </div>
      </section>
    </div>
  )
}