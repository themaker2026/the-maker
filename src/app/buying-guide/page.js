import InfoPage from '@/components/InfoPage'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Brass Buying Guide for Wholesale Buyers',
  description:
    'How to order brass bells and key rings from Moradabad: choosing a finish, what to send for a quote, how an order works and caring for brass.',
  path: '/buying-guide',
})

const BLOCKS = [
  ['Choosing a finish', 'Polished brass is bright and reflective. Brushed brass has a softer, satin surface. Antique finishes are darkened for an aged look.'],
  ['What to send for a quote', 'Tell us the product, quantity, finish, any engraving or packaging you need, the destination country and when you need it.'],
  ['How an order works', 'You send an enquiry. We reply with a quotation covering price, lead time, payment and shipping. You can ask for a sample. Production and quality checks follow, then export packing, documents and dispatch.'],
  ['Caring for brass', 'Keep brass dry and wipe it with a soft cloth. It darkens naturally over time. Check before using metal polish on antique or coated finishes, because polish can remove them.'],
]

export default function BuyingGuidePage() {
  return (
    <InfoPage
      path="/buying-guide"
      title="Brass Buying Guide"
      intro="What to know before you place a wholesale order."
      blocks={BLOCKS}
      action={{ href: '/contact', label: 'Send us your requirements' }}
    />
  )
}
