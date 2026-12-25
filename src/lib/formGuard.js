import { WHATSAPP_NUMBER } from './site'

// Longest accepted input per field. The forms use the same numbers as maxLength.
export const LIMITS = {
  name: 100,
  email: 254,
  phone: 40,
  country: 60,
  company: 150,
  product_interest: 200,
  message: 5000,
}

// Hidden form field. People never see it, so only bots fill it in.
export const HONEYPOT = 'hp_check'

export const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/

export const FALLBACK_CONTACT = `WhatsApp +${WHATSAPP_NUMBER} or email info@themaker-tm.com`

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

// Kept in memory, so each server instance counts separately and a restart resets it.
// Enough to stop a simple script; not a substitute for a firewall or CAPTCHA.
export function rateLimited(req, form) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const key = `${form}:${ip}`
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((time) => now - time < WINDOW_MS)

  if (recent.length >= MAX_PER_WINDOW) return true

  if (hits.size > 5000) hits.clear()
  hits.set(key, [...recent, now])
  return false
}
