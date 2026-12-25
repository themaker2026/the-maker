import { createClient } from '@/lib/supabase/server'
import { escapeHtml } from '@/lib/escapeHtml'
import { Resend } from 'resend'

export async function POST(req) {
  try {
    const body = await req.json()
    const {
      name,
      email,
      phone,
      country,
      company,
      product_interest,
      message,
    } = body

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return Response.json(
        { error: 'Name, email and message are required.' },
        { status: 400 }
      )
    }

    if (!email.includes('@')) {
      return Response.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { error: dbError } = await supabase
      .from('inquiries')
      .insert({
        name: name.trim(),
        email: email.trim(),
        phone: phone?.trim() || null,
        country: country?.trim() || null,
        company: company?.trim() || null,
        product_name: product_interest?.trim() || null,
        message: message.trim(),
        status: 'new',
      })

    if (dbError) throw dbError

    // Send Email to Owner using Resend
    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        const recipientEmail = process.env.OWNER_EMAIL || 'info@themaker-tm.com'
        const senderEmail = process.env.RESEND_FROM_EMAIL || 'info@themaker-tm.com'
        
        // Only offer a reply address Resend will accept: a bad one would
        // reject the whole notification and lose the lead.
        const replyTo = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email.trim())
          ? email.trim()
          : undefined
        const field = (value) => escapeHtml(value?.trim() || 'N/A')

        const { error: emailError } = await resend.emails.send({
          from: senderEmail,
          to: recipientEmail,
          replyTo,
          subject: `New Inquiry from ${name.trim()}`,
          html: `
            <h2>New Contact Inquiry</h2>
            <p><strong>Name:</strong> ${field(name)}</p>
            <p><strong>Email:</strong> ${field(email)}</p>
            <p><strong>Phone:</strong> ${field(phone)}</p>
            <p><strong>Country:</strong> ${field(country)}</p>
            <p><strong>Company:</strong> ${field(company)}</p>
            <p><strong>Product Interest:</strong> ${field(product_interest)}</p>
            <hr />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap">${field(message)}</p>
          `
        })

        if (emailError) {
          console.error('Resend email error:', emailError)
        }
      } catch (emailErr) {
        console.error('Resend execution error:', emailErr)
      }
    }

    return Response.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return Response.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}