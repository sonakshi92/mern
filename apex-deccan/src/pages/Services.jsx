import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchServices } from '../data/api.js'
import { services as fallbackServices } from '../data/content.js'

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

const cardVariant = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
  }
}

export default function Services() {
  const [services, setServices] = useState(fallbackServices)
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    fetchServices(fallbackServices).then(setServices)
  }, [])

  return (
    <div style={{ background: '#05070a', color: '#f7f4ee', overflowX: 'hidden', minHeight: '100vh', position: 'relative' }}>
      
      {/* 🚀 Cyber Background Matrix Grid */}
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

      {/* Ambient Pulsing Gold Aura */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '15%',
          left: '-5%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 154, 63, 0.2) 0%, rgba(0,0,0,0) 70%)',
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
            style={{ maxWidth: '800px', marginBottom: '3.5rem' }}
          >
            {/* Live Telemetry Badge */}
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
                // CORE_CAPABILITIES
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)', lineHeight: 1.1, marginBottom: '1.2rem', fontWeight: 900 }}
            >
              Next-generation platforms for{' '}
              <span style={{ 
                background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 50%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 15px rgba(240,215,142,0.25))'
              }}>
                hyper-growth scale
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} style={{ fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.8 }}>
              From high-conversion landing engines to complex enterprise e-commerce platforms and automated marketing systems — pick what your business needs today and scale seamlessly as you grow.
            </motion.p>
          </motion.div>

          {/* Holographic Cards Grid */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem'
            }}
          >
            {services.map((s, idx) => (
              <motion.div
                key={s.id || idx}
                variants={cardVariant}
                onMouseEnter={() => setHoveredId(s.id || idx)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  borderColor: 'rgba(240, 215, 142, 0.45)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(201,154,63,0.18)'
                }}
                style={{
                  background: 'rgba(12, 15, 23, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '24px',
                  padding: '2.2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backdropFilter: 'blur(16px)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease'
                }}
              >
                {/* Top Border Glow Accent */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: hoveredId === (s.id || idx)
                    ? 'linear-gradient(90deg, transparent, #f0d78e, transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)'
                }} />

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#f0d78e', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                      MODULE_0{idx + 1}
                    </span>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '12px', 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontFamily: 'monospace' 
                    }}>
                      SYSTEM_READY
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.8rem', lineHeight: 1.2 }}>
                    {s.name}
                  </h3>

                  <p style={{ fontSize: '0.95rem', opacity: 0.8, lineHeight: 1.6, margin: 0 }}>
                    {s.blurb}
                  </p>
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: '#f0d78e', fontFamily: 'monospace' }}>
                    [VIEW SPECIFICATIONS]
                  </span>
                  <motion.span 
                    animate={{ x: hoveredId === (s.id || idx) ? 5 : 0 }}
                    style={{ fontSize: '1.1rem', color: '#f0d78e' }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Link Footer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ 
              marginTop: '4.5rem', 
              textAlign: 'center',
              padding: '3rem 2rem',
              background: 'rgba(15, 18, 26, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '24px',
              backdropFilter: 'blur(12px)'
            }}
          >
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.8rem' }}>Ready to configure your stack?</h2>
            <p style={{ opacity: 0.75, maxWidth: '580px', margin: '0 auto 1.8rem', fontSize: '1rem' }}>
              Explore transparent pricing tiers or get a custom scope tailored specifically to your operational requirements.
            </p>
            <Link to="/pricing" style={{ textDecoration: 'none' }}>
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
                Inspect Pricing & Packages 🚀
              </motion.button>
            </Link>
          </motion.div>

        </div>
      </section>
    </div>
  )
}