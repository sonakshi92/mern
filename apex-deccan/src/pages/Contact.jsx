import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { submitContactForm } from '../data/api.js'
import { contact } from '../data/content.js'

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

const initialForm = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [focusedField, setFocusedField] = useState(null)

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitContactForm(form)
      setStatus('sent')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
    }
  }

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

      {/* Ambient Gold Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.12, 0.28, 0.12],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 154, 63, 0.2) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(80px)'
        }}
      />

      <section className="section" style={{ position: 'relative', zIndex: 2, padding: '7rem 0 5rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', alignItems: 'start' }}>
          
          {/* 📡 Left: Terminal Contact Brief */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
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
                // DIRECT_COMMUNICATION_LINK
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.5rem)', lineHeight: 1.1, marginBottom: '1.2rem', fontWeight: 900 }}
            >
              Initialize project{' '}
              <span style={{ 
                background: 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 50%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 15px rgba(240,215,142,0.25))'
              }}>
                transmission
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} style={{ fontSize: '1.05rem', lineHeight: 1.6, opacity: 0.8, marginBottom: '2.5rem' }}>
              We monitor all inbound inquiries around the clock. Transmit your project specs below or reach out directly through our encrypted channels.
            </motion.p>

            {/* Interactive Contact Cards */}
            <motion.div variants={staggerContainer} style={{ display: 'grid', gap: '1.2rem' }}>
              
              {/* Email Card */}
              <motion.a
                href={`mailto:${contact.email}`}
                variants={fadeInUp}
                whileHover={{ y: -4, borderColor: 'rgba(240, 215, 142, 0.45)', boxShadow: '0 0 20px rgba(201,154,63,0.15)' }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  padding: '1.2rem 1.5rem',
                  background: 'rgba(15, 18, 26, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  backdropFilter: 'blur(12px)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(240, 215, 142, 0.1)',
                  border: '1px solid rgba(240, 215, 142, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  color: '#f0d78e'
                }}>
                  ✉️
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#f0d78e', fontFamily: 'monospace', letterSpacing: '0.05em' }}>EMAIL_CHANNEL</div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 600, color: '#ffffff', marginTop: '0.2rem' }}>{contact.email}</div>
                </div>
              </motion.a>

              {/* Phone / WhatsApp Card */}
              <motion.a
                href={`https://wa.me/91${contact.phone}`}
                target="_blank"
                rel="noreferrer"
                variants={fadeInUp}
                whileHover={{ y: -4, borderColor: 'rgba(37, 211, 102, 0.45)', boxShadow: '0 0 20px rgba(37,211,102,0.15)' }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  padding: '1.2rem 1.5rem',
                  background: 'rgba(15, 18, 26, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  backdropFilter: 'blur(12px)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(37, 211, 102, 0.1)',
                  border: '1px solid rgba(37, 211, 102, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  color: '#25D366'
                }}>
                  💬
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#25D366', fontFamily: 'monospace', letterSpacing: '0.05em' }}>DIRECT_CALL / WHATSAPP</div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 600, color: '#ffffff', marginTop: '0.2rem' }}>+{contact.phone}</div>
                </div>
              </motion.a>

            </motion.div>
          </motion.div>

          {/* ⚡ Right: Holographic Transmission Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                background: 'rgba(12, 15, 23, 0.75)',
                border: '1px solid rgba(240, 215, 142, 0.2)',
                borderRadius: '24px',
                padding: '2.5rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(201, 154, 63, 0.08)',
                display: 'grid',
                gap: '1.2rem',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Top Accent Line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, transparent, rgba(240, 215, 142, 0.6), transparent)'
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#f0d78e', fontFamily: 'monospace' }}>
                  // SYSTEM_FORM_INTERFACE
                </span>
                <span style={{ fontSize: '0.75rem', opacity: 0.5, fontFamily: 'monospace' }}>SECURE_SSL</span>
              </div>

              <Field 
                label="Full Name" 
                value={form.name} 
                onChange={update('name')} 
                required 
                placeholder="e.g. Alex Mercer"
                isFocused={focusedField === 'name'}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
              />
              
              <Field 
                label="Email Address" 
                type="email" 
                value={form.email} 
                onChange={update('email')} 
                required 
                placeholder="e.g. alex@enterprise.com"
                isFocused={focusedField === 'email'}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.2rem' }}>
                <Field 
                  label="Phone Number" 
                  value={form.phone} 
                  onChange={update('phone')} 
                  placeholder="+91 98765 43210"
                  isFocused={focusedField === 'phone'}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                />
                
                <Field 
                  label="Interested Service" 
                  value={form.service} 
                  onChange={update('service')} 
                  placeholder="e.g. Web Architecture"
                  isFocused={focusedField === 'service'}
                  onFocus={() => setFocusedField('service')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <label style={{ display: 'grid', gap: '0.5rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#f7f4ee', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Message Brief</span>
                  <span style={{ color: '#f0d78e', fontSize: '0.75rem', fontFamily: 'monospace' }}>REQUIRED</span>
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={update('message')}
                  required
                  placeholder="Describe your vision or technical requirements..."
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    padding: '0.9rem 1rem',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: focusedField === 'message' ? '1px solid #f0d78e' : '1px solid rgba(255, 255, 255, 0.12)',
                    boxShadow: focusedField === 'message' ? '0 0 15px rgba(240, 215, 142, 0.25)' : 'none',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'all 0.25s ease'
                  }}
                />
              </label>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: status === 'sending' ? 1 : 1.02, boxShadow: '0 0 25px rgba(201, 154, 63, 0.4)' }}
                whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                style={{
                  marginTop: '0.5rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: status === 'sending' ? 'rgba(201, 154, 63, 0.4)' : 'linear-gradient(90deg, #f0d78e 0%, #c99a3f 100%)',
                  border: 'none',
                  color: '#05070a',
                  fontWeight: 800,
                  fontSize: '1rem',
                  letterSpacing: '0.04em',
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  transition: 'all 0.3s ease'
                }}
              >
                {status === 'sending' ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid #05070a', borderTopColor: 'transparent', borderRadius: '50%' }}
                    />
                    Transmitting...
                  </>
                ) : (
                  'Transmit Message 🚀'
                )}
              </motion.button>

              {/* Status Feedback Animations */}
              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      padding: '0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(16, 185, 129, 0.12)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      color: '#10B981',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      textAlign: 'center',
                      fontFamily: 'monospace'
                    }}
                  >
                    ✓ Transmission received. We will initiate contact shortly.
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      padding: '0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(239, 68, 68, 0.12)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      color: '#EF4444',
                      fontSize: '0.88rem',
                      fontWeight: 500,
                      textAlign: 'center'
                    }}
                  >
                    ⚠️ Transmission unacknowledged (API offline). Please transmit via email directly.
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

        </div>
      </section>
    </div>
  )
}

function Field({ label, type = 'text', value, onChange, required, placeholder, isFocused, onFocus, onBlur }) {
  return (
    <label style={{ display: 'grid', gap: '0.4rem' }}>
      <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#f7f4ee', display: 'flex', justifyContent: 'space-between' }}>
        <span>{label}</span>
        {required && <span style={{ color: '#f0d78e', fontSize: '0.75rem', fontFamily: 'monospace' }}>REQUIRED</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{
          padding: '0.85rem 1rem',
          background: 'rgba(0, 0, 0, 0.4)',
          border: isFocused ? '1px solid #f0d78e' : '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: isFocused ? '0 0 15px rgba(240, 215, 142, 0.25)' : 'none',
          borderRadius: '12px',
          color: '#ffffff',
          fontSize: '0.95rem',
          outline: 'none',
          transition: 'all 0.25s ease'
        }}
      />
    </label>
  )
}