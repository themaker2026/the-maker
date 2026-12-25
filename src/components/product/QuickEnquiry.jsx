'use client'

import { useState, useSyncExternalStore } from 'react'
import { track } from '@/lib/analytics'
import s from '@/components/contact/Contact.module.css'

const subscribe = () => () => {}

const FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', max: 100, required: true },
  { name: 'email', label: 'Email Address', type: 'email', max: 254, required: true },
  { name: 'company', label: 'Company', type: 'text', max: 150 },
]

export default function QuickEnquiry({ productName }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  // Stays disabled until the page is interactive, so the browser never submits it by itself
  const ready = useSyncExternalStore(subscribe, () => true, () => false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('loading')
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, product_interest: productName.slice(0, 200) }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      track('generate_lead')
      setStatus('success')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setStatus('idle')
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px 64px' }}>
      <div className={s.form_panel}>
        <h2 className={s.form_title}>Enquire about this product</h2>
        <div aria-live="polite">
          {status === 'success' && <p>Message sent. We will reply within 24 hours.</p>}
          {error && <p className={s.form_error} role="alert">{error}</p>}
        </div>

        {status !== 'success' && (
          <form className={s.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="hp_check"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
            />
            {FIELDS.map((field) => (
              <div key={field.name} className={s.field}>
                <label htmlFor={`quick-${field.name}`} className={s.field_label}>
                  {field.label}
                  {field.required && <span className={s.required}>*</span>}
                </label>
                <input
                  id={`quick-${field.name}`}
                  name={field.name}
                  type={field.type}
                  maxLength={field.max}
                  required={field.required}
                  className={s.field_input}
                />
              </div>
            ))}
            <div className={s.field}>
              <label htmlFor="quick-message" className={s.field_label}>
                Message<span className={s.required}>*</span>
              </label>
              <textarea
                id="quick-message"
                name="message"
                maxLength={5000}
                required
                className={`${s.field_input} ${s.field_textarea}`}
                placeholder="Quantity, finish, destination country"
              />
            </div>
            <button type="submit" className={s.submit_btn} disabled={!ready || status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
