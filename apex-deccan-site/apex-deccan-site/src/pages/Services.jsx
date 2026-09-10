import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchServices } from '../data/api.js'
import { services as fallbackServices } from '../data/content.js'

export default function Services() {
  const [services, setServices] = useState(fallbackServices)

  useEffect(() => {
    fetchServices(fallbackServices).then(setServices)
  }, [])

  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow-rule">
          <span className="eyebrow-rule__label">Services</span>
          <span className="eyebrow-rule__line" />
        </div>
        <h1 style={{ marginBottom: '1rem' }}>Website, e-commerce & marketing services</h1>
        <p style={{ marginBottom: '2.5rem' }}>
          From a single landing page to a full online store with ongoing marketing —
          pick what your business needs today and add on as you grow.
        </p>
        <div className="grid grid--2">
          {services.map((s) => (
            <div className="card" key={s.id}>
              <h3>{s.name}</h3>
              <p>{s.blurb}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '3rem' }}>
          <Link to="/pricing" className="btn btn--gold">See pricing & packages</Link>
        </div>
      </div>
    </section>
  )
}
