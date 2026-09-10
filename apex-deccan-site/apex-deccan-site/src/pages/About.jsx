import { process } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'

const highlights = [
  { title: 'Modern & Creative Designs', detail: 'Pixel-perfect, responsive websites' },
  { title: 'On-Time Delivery', detail: 'We respect your deadlines' },
  { title: 'SEO Optimized', detail: 'Built to rank higher on Google' },
  { title: 'Ongoing Support', detail: "We're with you after launch" },
  { title: '100% Customer Satisfaction', detail: 'We deliver beyond expectations' },
  { title: 'Affordable Pricing', detail: 'Premium quality at great value' },
]

export default function About() {
  const [trackRef, trackInView] = useInView({ threshold: 0.4 })
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="eyebrow-rule">
            <span className="eyebrow-rule__label">About Us</span>
            <span className="eyebrow-rule__line" />
          </div>
          <h1 style={{ marginBottom: '1rem' }}>Turning your vision into the digital world</h1>
          <p style={{ maxWidth: '68ch' }}>
            At Apex Deccan Digital, we help businesses establish a strong online presence
            through innovative, responsive, and user-friendly digital solutions. From
            professional business websites and e-commerce stores to custom web applications
            and SEO services, we deliver solutions tailored to your goals and designed for growth.
          </p>
          <p style={{ maxWidth: '68ch' }}>
            We're committed to high-quality, affordable, result-driven work with a focus on
            creativity, performance, and customer satisfaction — whether you're a startup,
            a small business, or a growing enterprise.
          </p>

          <div className="grid grid--3" style={{ marginTop: '2.5rem' }}>
            {highlights.map((h) => (
              <div className="card" key={h.title}>
                <h3 style={{ fontSize: '1.05rem' }}>{h.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{h.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-raised)', borderTop: '1px solid var(--line)' }}>
        <div className="container">
          <div className="eyebrow-rule">
            <span className="eyebrow-rule__label">Our Process</span>
            <span className="eyebrow-rule__line" />
          </div>
          <h2 style={{ marginBottom: '2rem' }}>A proven, transparent 6-step process</h2>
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
    </>
  )
}
