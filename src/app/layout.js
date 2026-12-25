import { Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar/Navbar'
import Footer from '@/components/footer/Footer'
import Analytics from '@/components/analytics/Analytics'
import WhatsAppButton from '@/components/analytics/WhatsAppButton'
import { SITE_URL } from '@/lib/site'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from '@/lib/seo'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-playfair-display',
})

// Social defaults for pages without their own (such as "not found")
const social = pageMetadata({ description: DEFAULT_DESCRIPTION, path: '/' })

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s — The Maker',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'brass handicrafts export',
    'brass bells manufacturer India',
    'Moradabad brass export',
    'wholesale brass items',
    'handcrafted brass key rings',
    'Indian handicrafts export',
    'brass decorative items wholesale',
    'Moradabad handicraft manufacturer',
  ],
  authors: [{ name: 'Arham', url: 'https://github.com/Arham2004m' }],
  creator: 'Arham',
  openGraph: { ...social.openGraph, url: undefined },
  twitter: social.twitter,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={playfairDisplay.variable}>
      <body className={playfairDisplay.className}>
        <a href="#main-content" className="skip_link">Skip to main content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
