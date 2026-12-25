import ContactHero from '@/components/contact/ContactHero'
import ContactSection from '@/components/contact/ContactSection'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Get in touch with The Maker. Send us an enquiry for brass bells, key rings, and handicrafts. We respond within 24 hours.',
  path: '/contact',
})

export default async function ContactPage({ searchParams }) {
  // Set by the "Enquire" buttons on products
  const { name } = await searchParams

  return (
    <>
      <ContactHero />
      <ContactSection productName={Array.isArray(name) ? name[0] : name} />
    </>
  )
}
