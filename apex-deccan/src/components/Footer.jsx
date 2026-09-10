import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { contact } from '../data/content.js'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer 
      style={{ 
        position: 'relative',
        background: '#030407', 
        color: '#f7f4ee', 
        borderTop: '1px solid rgba(240, 215, 142, 0.15)',
        overflow: 'hidden',
        paddingTop: '4.5rem',
        paddingBottom: '2rem'
      }}
    >
      {/* Background Cyber Grid Lines Effect */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          opacity: 0.04, 
          pointerEvents: 'none',
          backgroundImage: `
            linear-gradient(to right, rgba(240, 215, 142, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(240, 215, 142, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} 
      />

      {/* Ambient Radial Glow Effect */}
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 154, 63, 0.12) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(60px)'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* TOP SECTION: Grid Layout */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '3rem',
            paddingBottom: '3.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span 
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #1e2430 0%, #0c0f14 100%)',
                  border: '1px solid rgba(240, 215, 142, 0.4)',
                  color: '#f0d78e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  boxShadow: '0 0 12px rgba(201, 154, 63, 0.3)'
                }}
              >
                A
              </span>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#f7f4ee', letterSpacing: '-0.01em' }}>
                Apex <span style={{ color: '#f0d78e', fontWeight: 500 }}>Deccan Digital</span>
              </h3>
            </div>

            <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(247, 244, 238, 0.7)', lineHeight: 1.6, maxWidth: '32ch' }}>
              Architecting next-generation web applications, high-converting digital branding, and automated search engines.
            </p>

            {/* Live System Status Node */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
              <span style={{ position: 'relative', display: 'flex', width: '8px', height: '8px' }}>
                <span style={{ position: 'absolute', display: 'inline-flex', width: '100%', height: '100%', borderRadius: '50%', background: '#10B981', opacity: 0.75, animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
                <span style={{ relative: 'relative', display: 'inline-flex', borderRadius: '50%', width: '8px', height: '8px', background: '#10B981' }} />
              </span>
              <span style={{ fontSize: '0.78rem', color: '#10B981', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 style={{ color: '#f0d78e', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.2rem', fontWeight: 700 }}>
              // Navigation
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services Capabilities' },
                { to: '/pricing', label: 'Investment Plans' },
                { to: '/about', label: 'Our Process' },
                { to: '/contact', label: 'Get in Touch' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.to} 
                    style={{ 
                      color: 'rgba(247, 244, 238, 0.75)', 
                      textDecoration: 'none', 
                      fontSize: '0.92rem',
                      transition: 'all 0.25s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#f0d78e'
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(247, 244, 238, 0.75)'
                      e.currentTarget.style.transform = 'translateX(0px)'
                    }}
                  >
                    <span style={{ opacity: 0.4, fontSize: '0.75rem' }}>›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Cyber Contact Lines */}
          <div>
            <h4 style={{ color: '#f0d78e', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.2rem', fontWeight: 700 }}>
              // Connect Hub
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <motion.a 
                whileHover={{ x: 4 }}
                href={`mailto:${contact.email}`} 
                style={{ 
                  color: 'rgba(247, 244, 238, 0.85)', 
                  textDecoration: 'none', 
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <span>📧</span>
                <span>{contact.email}</span>
              </motion.a>

              <motion.a 
                whileHover={{ x: 4 }}
                href={`https://wa.me/91${contact.phone}`} 
                target="_blank" 
                rel="noreferrer"
                style={{ 
                  color: 'rgba(247, 244, 238, 0.85)', 
                  textDecoration: 'none', 
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <span>💬</span>
                <span>+{contact.phone} <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>(WhatsApp)</span></span>
              </motion.a>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Copyright & Legal */}
        <div 
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            paddingTop: '2rem', 
            fontSize: '0.82rem', 
            color: 'rgba(247, 244, 238, 0.5)',
            gap: '1rem'
          }}
        >
          <div>
            © {currentYear} Apex Deccan Digital. Crafted for peak digital performance.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}>Privacy Policy</span>
            <span>•</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}>Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  )
}