import { contact } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="section--dark" style={{ paddingTop: '3rem', paddingBottom: '2rem' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ color: 'var(--paper)', marginBottom: '0.4rem' }}>Apex Deccan Digital</h3>
          <p>Turning Your Vision Into the Digital World</p>
        </div>
        <div>
          <p style={{ marginBottom: '0.3rem' }}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>
            <a href={`https://wa.me/91${contact.phone}`} target="_blank" rel="noreferrer">
              {contact.phone} (Call / WhatsApp)
            </a>
          </p>
        </div>
      </div>
      <div className="container" style={{ marginTop: '2rem', fontSize: '0.85rem', opacity: 0.6 }}>
        © {new Date().getFullYear()} Apex Deccan Digital. All Rights Reserved.
      </div>
    </footer>
  )
}
