import { createClient } from '@/lib/supabase/server'
import { escapeHtml } from '@/lib/escapeHtml'
import { Resend } from 'resend'
import { EMAIL_PATTERN, HONEYPOT, LIMITS, rateLimited } from '@/lib/formGuard'

export async function POST(req) {
  try {
    const body = await req.json().catch(() => null)

    // Look successful to bots so they do not try another way
    if (body?.[HONEYPOT]) return Response.json({ success: true })

    const email = typeof body?.email === 'string' ? body.email.trim() : ''

    if (email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) {
      return Response.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    if (rateLimited(req, 'subscribe')) {
      return Response.json(
        { error: 'Too many attempts. Please try again in a few minutes.' },
        { status: 429 }
      )
    }

    const supabase = await createClient()

    // Save to subscribers table
    const { error: dbError } = await supabase
      .from('subscribers')
      .insert({ email })

    if (dbError) {
      // Answer as for a new address, so nobody can test who is subscribed
      if (dbError.code === '23505') return Response.json({ success: true })
      throw dbError
    }

    // Notify owner via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        const recipientEmail = process.env.OWNER_EMAIL || 'info@themaker-tm.com'
        const senderEmail = process.env.RESEND_FROM_EMAIL || 'info@themaker-tm.com'

        const { error: emailError } = await resend.emails.send({
          from: senderEmail,
          to: recipientEmail,
          subject: `New Newsletter Subscriber!`,
          html: `
            <h2>New Subscriber</h2>
            <p>A new user has subscribed to the newsletter:</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          `
        })

        if (emailError) {
          console.error('Resend subscribe email error:', emailError)
        }
      } catch (emailErr) {
        console.error('Resend execution error:', emailErr)
      }
    }

    return Response.json({ success: true })
  } catch (err) {
    console.error('Subscribe error:', err)
    return Response.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}