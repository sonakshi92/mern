import { useState } from 'react'
import { submitContactForm } from '../data/api.js'
import { contact } from '../data/content.js'

const initialForm = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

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
    <section className="section">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '3rem' }}>
        <div>
          <div className="eyebrow-rule">
            <span className="eyebrow-rule__label">Get In Touch</span>
            <span className="eyebrow-rule__line" />
          </div>
          <h1 style={{ marginBottom: '1rem' }}>Let's talk about your project</h1>
          <p>We reply to every email, and you can call or WhatsApp us anytime.</p>
          <div style={{ marginTop: '2rem' }}>
            <p style={{ marginBottom: '0.4rem' }}>
              <strong style={{ color: 'var(--navy-950)' }}>Email</strong><br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <p>
              <strong style={{ color: 'var(--navy-950)' }}>Call / WhatsApp</strong><br />
              <a href={`https://wa.me/91${contact.phone}`} target="_blank" rel="noreferrer">{contact.phone}</a>
            </p>
          </div>
        </div>

        <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <Field label="Name" value={form.name} onChange={update('name')} required />
          <Field label="Email" type="email" value={form.email} onChange={update('email')} required />
          <Field label="Phone" value={form.phone} onChange={update('phone')} />
          <Field label="Service you're interested in" value={form.service} onChange={update('service')} />
          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Message</span>
            <textarea
              rows={4}
              value={form.message}
              onChange={update('message')}
              required
              style={{ padding: '0.7rem', border: '1px solid var(--line)', borderRadius: 'var(--radius-sm)' }}
            />
          </label>

          <button className="btn btn--gold" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          {status === 'sent' && <p style={{ color: '#2c7a3f' }}>Thanks — we'll get back to you shortly.</p>}
          {status === 'error' && (
            <p style={{ color: '#b0453a' }}>
              Couldn't reach the server just yet (the contact API isn't deployed). Please email us directly for now.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function Field({ label, type = 'text', value, onChange, required }) {
  return (
    <label style={{ display: 'grid', gap: '0.4rem' }}>
      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        style={{ padding: '0.7rem', border: '1px solid var(--line)', borderRadius: 'var(--radius-sm)' }}
      />
    </label>
  )
}
