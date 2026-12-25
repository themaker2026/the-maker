import Breadcrumbs from '@/components/Breadcrumbs'
import ContactHero from '@/components/contact/ContactHero'
import ContactSection from '@/components/contact/ContactSection'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Brass Export Enquiries & Quotes',
  description:
    'Send The Maker an enquiry for brass bells, key rings and handicrafts from Moradabad, India. Ask about wholesale and export orders.',
  path: '/contact',
})

// Set by the "Request a sample" and "bulk order quote" links
const REQUESTS = { sample: 'Sample request', bulk: 'Bulk order quote' }
const first = (value) => (Array.isArray(value) ? value[0] : value)

export default async function ContactPage({ searchParams }) {
  const params = await searchParams
  // Set by the "Enquire" buttons on products
  const name = first(params.name)
  const request = REQUESTS[first(params.request)]

  return (
    <>
      <Breadcrumbs compact items={[{ name: 'Contact', href: '/contact' }]} />
      <ContactHero />
      <ContactSection productName={name && request ? `${request}: ${name}` : name} />
    </>
  )
}
