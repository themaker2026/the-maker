import InfoPage from '@/components/InfoPage'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Wholesale Brass Trade Partners',
  description:
    'Work with The Maker as a wholesale or retail partner: custom brass products from Moradabad, samples, export documents and terms agreed per order.',
  path: '/trade',
})

const BLOCKS = [
  ['Order sizes to suit you', 'We offer low minimum order quantities. Pricing depends on the product, quantity and finish, and is confirmed in your quotation.'],
  ['Customisation', 'Finishes, packaging and engravings can be tailored to your market.'],
  ['Your own branding', 'Ask us about your own labels, engraving or packaging. We confirm what is possible for each product before you order.'],
  ['Samples first', 'Sample orders are welcome. Any sample and courier charges are confirmed before anything is sent.'],
  ['Export paperwork', 'GST invoicing, HS codes, certificates of origin and customs paperwork are handled end to end.'],
  ['Terms agreed per order', 'Payment, lead time and shipping are agreed with you and written into the quotation before work starts.'],
]

export default function TradePage() {
  return (
    <InfoPage
      path="/trade"
      title="Trade Partners"
      intro="For importers, wholesalers and retailers who want a long-term brass supplier in Moradabad."
      blocks={BLOCKS}
      action={{ href: '/contact?name=Trade%20partnership', label: 'Start a trade enquiry' }}
    />
  )
}
