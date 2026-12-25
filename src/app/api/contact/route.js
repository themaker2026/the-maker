import { createClient } from '@/lib/supabase/server'
import { escapeHtml } from '@/lib/escapeHtml'
import { Resend } from 'resend'
import { EMAIL_PATTERN, FALLBACK_CONTACT, HONEYPOT, LIMITS, rateLimited } from '@/lib/formGuard'

const reject = (error, status = 400) => Response.json({ error }, { status })

// Returns false (instead of throwing) if the alert could not be sent
async function sendAlert(lead) {
  if (!process.env.RESEND_API_KEY) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return false
  }

  const field = (value) => escapeHtml(value || 'N/A')

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'info@themaker-tm.com',
      to: process.env.OWNER_EMAIL || 'info@themaker-tm.com',
      replyTo: lead.email,
      subject: `New Inquiry from ${lead.name.replace(/\s+/g, ' ')}`,
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${field(lead.name)}</p>
        <p><strong>Email:</strong> ${field(lead.email)}</p>
        <p><strong>Phone:</strong> ${field(lead.phone)}</p>
        <p><strong>Country:</strong> ${field(lead.country)}</p>
        <p><strong>Company:</strong> ${field(lead.company)}</p>
        <p><strong>Product Interest:</strong> ${field(lead.product_interest)}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap">${field(lead.message)}</p>
      `,
    })
    if (error) console.error('Resend email error:', error)
    return !error
  } catch (err) {
    console.error('Resend execution error:', err)
    return false
  }
}

async function saveInquiry(lead, emailed) {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('inquiries')
      .insert({
        name: lead.name,
        email: lead.email,
        phone: lead.phone || null,
        country: lead.country || null,
        company: lead.company || null,
        product_name: lead.product_interest || null,
        // So the owner can see in the dashboard that no email arrived for this one
        message: emailed ? lead.message : `[Email alert not sent]\n${lead.message}`,
        status: 'new',
      })
    if (error) console.error('Inquiry insert error:', error)
    return !error
  } catch (err) {
    console.error('Inquiry insert error:', err)
    return false
  }
}

export async function POST(req) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return reject('Invalid request.')

  // Look successful to bots so they do not try another way
  if (body[HONEYPOT]) return Response.json({ success: true })

  const lead = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = body[key] ?? ''
    if (typeof value !== 'string') return reject('Invalid request.')
    if (value.trim().length > max) return reject(`Please shorten the ${key.replace('_', ' ')} field.`)
    lead[key] = value.trim()
  }

  if (!lead.name || !lead.email || !lead.message) return reject('Name, email and message are required.')
  if (!EMAIL_PATTERN.test(lead.email)) return reject('Please enter a valid email address.')

  if (rateLimited(req, 'contact')) {
    return reject(`Too many messages. Please wait a few minutes, or reach us on ${FALLBACK_CONTACT}.`, 429)
  }

  // Either the email or the saved record is enough to keep the lead
  const emailed = await sendAlert(lead)
  const saved = await saveInquiry(lead, emailed)

  if (!emailed && !saved) {
    return reject(`We could not send your message. Please reach us on ${FALLBACK_CONTACT}.`, 500)
  }

  return Response.json({ success: true })
}
