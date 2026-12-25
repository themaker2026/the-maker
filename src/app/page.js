import Hero from '@/components/hero/Hero'
import BellBrandSection from '@/components/hero/BellBrandSection'
import ProductsSection from '@/components/products/ProductsSection'
import WhyUs from '@/components/why/WhyUs'
import StoryTeaser from '@/components/story/StoryTeaser'
import CTABanner from '@/components/cta/CTABanner'
import { createPublicClient } from '@/lib/supabase/public'
import { withCategoryName } from '@/lib/products'
import { jsonLd, pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

// Rebuilt at most once a minute, so dashboard changes show up without a deploy
export const revalidate = 60

export const metadata = pageMetadata({
  description:
    'Export-quality handcrafted brass bells, key rings, and decorative items from Moradabad, India. Trusted by wholesale buyers in 30+ countries.',
  path: '/',
})

async function getShowcase() {
  const supabase = createPublicClient()
  const [featured, active] = await Promise.all([
    supabase
      .from('products')
      .select('id, name, slug, images, categories ( name )')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(4),
    supabase.from('products').select('category_id, categories ( slug )').eq('is_active', true),
  ])
  // Throwing keeps the last good copy of the page instead of caching an empty one
  if (featured.error || active.error) throw featured.error || active.error

  const counts = {}
  for (const row of active.data) {
    const slug = row.categories?.slug
    if (slug) counts[slug] = (counts[slug] || 0) + 1
  }
  return { products: withCategoryName(featured.data), counts }
}

export default async function HomePage() {
  const { products, counts } = await getShowcase()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'The Maker',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      'Premium brass handicraft manufacturer and exporter based in Moradabad, India.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Moradabad',
      addressRegion: 'Uttar Pradesh',
      postalCode: '244001',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+919027432715',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      'https://www.facebook.com/share/1CEyotm6Cn/',
      'https://www.instagram.com/the_maker_tm1?igsi=MWs3cm1hb2lhOWN3dA==',
      'https://www.linkedin.com/company/themaker',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
      <Hero />
      <BellBrandSection />
      <ProductsSection products={products} counts={counts} />
      <WhyUs />
      <StoryTeaser />
      <CTABanner />
    </>
  )
}