import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchServices } from '../data/api.js'
import { services as fallbackServices, process } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

export default function Home() {
  const [services, setServices] = useState(fallbackServices)
  const [trackRef, trackInView] = useInView({ threshold: 0.4 })

  useEffect(() => {
    fetchServices(fallbackServices).then(setServices)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="section--dark hero">
        <div className="container hero__row">
          <div className="hero__copy">
            <div className="eyebrow-rule">
              <span className="eyebrow-rule__label">Apex Deccan Digital</span>
              <span className="eyebrow-rule__line" />
            </div>
            <h1>We build brands.<br />We build websites.<br />We grow businesses.</h1>
            <p style={{ maxWidth: '52ch', fontSize: '1.05rem' }}>
              A Hyderabad-based digital studio helping startups and small businesses
              turn ideas into fast, modern, search-ready websites — and the marketing
              that gets them found.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn--gold">Get a free consultation</Link>
              <Link to="/services" className="btn btn--outline">See our services</Link>
            </div>
          </div>
          <HeroMark />
        </div>
      </section>

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <div className="eyebrow-rule">
            <span className="eyebrow-rule__label">What we do</span>
            <span className="eyebrow-rule__line" />
          </div>
          <h2 style={{ marginBottom: '2rem' }}>Everything your business needs online</h2>
          <div className="grid grid--3">
            {services.slice(0, 6).map((s) => (
              <div className="card" key={s.id}>
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ background: 'var(--paper-raised)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="eyebrow-rule">
            <span className="eyebrow-rule__label">How we work</span>
            <span className="eyebrow-rule__line" />
          </div>
          <h2 style={{ marginBottom: '2rem' }}>A proven, transparent process</h2>
          <div className={`process-track ${trackInView ? 'is-in-view' : ''}`} ref={trackRef}>
            {process.map((p, i) => (
              <div
                className="process-track__step"
                key={p.step}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="process-track__num">{p.step}</div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section--dark section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Let's build something amazing together</h2>
          <p style={{ margin: '0 auto 2rem' }}>Free consultation. Transparent pricing. 30-day support after launch.</p>
          <Link to="/contact" className="btn btn--gold">Start your project</Link>
        </div>
      </section>
    </>
  )
}

function HeroMark() {
  return (
    <svg
      className="hero-mark"
      viewBox="0 0 320 320"
      width="100%"
      role="img"
      aria-label="Apex Deccan Digital growth mark"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#c99a3f" />
          <stop offset="1" stopColor="#f0d78e" />
        </linearGradient>
      </defs>
      <polygon className="hero-mark__peak" points="160,40 220,260 190,260 160,170 130,260 100,260" fill="#f7f4ee" opacity="0.92" />
      <path className="hero-mark__path" d="M40 260 Q 120 220 160 150 T 260 60" fill="none" stroke="url(#goldGrad)" strokeWidth="10" strokeLinecap="round" />
      <path className="hero-mark__arrow" d="M240 60 L 268 55 L 258 82 Z" fill="#f0d78e" />
    </svg>
  )
}
