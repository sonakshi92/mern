import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPricing } from '../data/api.js'
import { pricing as fallbackPricing } from '../data/content.js'

export default function Pricing() {
  const [rows, setRows] = useState(fallbackPricing)

  useEffect(() => {
    fetchPricing(fallbackPricing).then(setRows)
  }, [])

  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow-rule">
          <span className="eyebrow-rule__label">Pricing & Packages</span>
          <span className="eyebrow-rule__line" />
        </div>
        <h1 style={{ marginBottom: '0.6rem' }}>Transparent pricing, no hidden charges</h1>
        <p style={{ marginBottom: '2.5rem' }}>
          Every package includes a free consultation and 30 days of support after delivery.
        </p>

        <div className="pricing-table">
          <div className="pricing-table__head">
            <span>Service</span>
            <span>Starting Price</span>
            <span>Includes</span>
          </div>
          {rows.map((row) => (
            <div className="pricing-table__row" key={row.service}>
              <span className="pricing-table__service">{row.service}</span>
              <span className="pricing-table__price">{row.price}</span>
              <span className="pricing-table__includes">{row.includes}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem' }}>
          <Link to="/contact" className="btn btn--gold">Get a free consultation</Link>
        </div>
      </div>
    </section>
  )
}
