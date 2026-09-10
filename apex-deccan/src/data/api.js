// Thin client for the PHP backend.
// In dev, /api/* is proxied to your local PHP server (see vite.config.js).
// In production, point API_BASE at your Hostinger PHP API URL, e.g.
// "https://api.apexdeccandigital.com" or "/api" if PHP lives on the same domain.

const API_BASE = import.meta.env.VITE_API_BASE || '/api'

async function getJSON(path, fallback) {
  try {
    const res = await fetch(`${API_BASE}${path}`)
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return await res.json()
  } catch (err) {
    // Backend not built/deployed yet — fall back to local content
    // so the site still renders during development.
    console.warn(`API ${path} unavailable, using local fallback`, err.message)
    return fallback
  }
}

export function fetchServices(fallback) {
  return getJSON('/services.php', fallback)
}

export function fetchPricing(fallback) {
  return getJSON('/pricing.php', fallback)
}

export async function submitContactForm(payload) {
  const res = await fetch(`${API_BASE}/contact.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to submit form')
  return res.json()
}
