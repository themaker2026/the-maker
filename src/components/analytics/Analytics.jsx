'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { track } from '@/lib/analytics'
import { WHATSAPP_NUMBER } from '@/lib/site'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

const CONTACT_LINKS = [
  // Only chats with the business; "share on WhatsApp" links are not leads
  [`https://wa.me/${WHATSAPP_NUMBER}`, 'whatsapp_click'],
  ['mailto:', 'email_click'],
  ['tel:', 'phone_click'],
]

export default function Analytics() {
  const pathname = usePathname()
  const enabled = Boolean(GA_ID) && !pathname?.startsWith('/dashboard')

  useEffect(() => {
    if (!enabled) return
    const onClick = (e) => {
      const href = e.target.closest?.('a')?.getAttribute('href') || ''
      const match = CONTACT_LINKS.find(([prefix]) => href.startsWith(prefix))
      if (match) track(match[1])
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  )
}
