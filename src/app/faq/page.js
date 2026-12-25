import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { jsonLd, pageMetadata } from '@/lib/seo'
import s from './faq.module.css'

export const metadata = pageMetadata({
  title: "Brass Export FAQ and Buyers' Guide",
  description:
    'Answers for wholesale buyers of brass from Moradabad: customisation, minimum orders, samples, export documentation and quality checks.',
  path: '/faq',
})

// Order terms are deliberately open: each quotation confirms them
const QUESTIONS = [
  ['Are you a brass bells manufacturer in India?', 'Yes. The Maker makes and exports brass bells, key rings and handicrafts from Moradabad, Uttar Pradesh, known as the brass capital of India. The company was founded in 2023.'],
  ['Which countries do you export to?', 'We export to wholesale buyers in 30+ countries.'],
  ['Can you customise products?', 'Yes. Finishes, packaging and engravings can be tailored to your market.'],
  ['What is the minimum order quantity?', 'We offer low minimum order quantities. Tell us the product and quantity you need and we will confirm.'],
  ['Can I order samples?', 'Yes, sample orders are welcome.'],
  ['What export documentation comes with a Moradabad brass order?', 'GST invoicing, HS codes, certificates of origin and full customs paperwork are handled end to end.'],
  ['Where does your brass come from?', 'We source premium-grade brass from certified Moradabad suppliers.'],
  ['How is quality checked?', 'Every item is hand-polished and inspected before it leaves the workshop, then export-packed and dispatched with full documentation.'],
  ['How long does an order take?', 'It depends on the product, quantity and customisation. We confirm an estimated lead time with your quotation.'],
  ['What are your payment terms?', 'Payment terms are agreed for each order and written into your quotation before work starts.'],
  ['How do you ship?', 'The shipping method and delivery terms are agreed with your quotation, based on order size, destination and how soon you need it.'],
  ['What if goods arrive damaged?', 'Contact us as soon as possible with photos of the items and packaging, and we will work with you on a fair solution.'],
  ['How quickly will you reply to an enquiry?', 'We respond within 24 hours.'],
]

export default function FaqPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: QUESTIONS.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Breadcrumbs compact items={[{ name: 'FAQ', href: '/faq' }]} />
      <section className={s.section}>
        <h1 className={s.title}>Questions Buyers Ask</h1>
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} className={s.item}>
            <summary className={s.question}>{question}</summary>
            <p className={s.answer}>{answer}</p>
          </details>
        ))}
        <p className={s.more}>
          Something else? <Link href="/contact">Send us an enquiry</Link>.
        </p>
      </section>
    </>
  )
}
