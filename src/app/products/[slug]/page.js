import { cache } from 'react'
import { notFound } from 'next/navigation'
import { createPublicClient } from '@/lib/supabase/public'
import ProductDetail from '@/components/product/ProductDetail'
import { jsonLd, pageMetadata } from '@/lib/seo'

// Each product page is cached and rebuilt at most once a minute
export const revalidate = 60
export const generateStaticParams = () => []

// Shared by generateMetadata and the page. Returns null for a product that does not exist;
// a database error throws, so it is never mistaken for a removed product.
const getProduct = cache(async (slug) => {
  const { data, error } = await createPublicClient()
    .from('products')
    // All columns, so optional details appear once their columns exist
    .select('*, categories ( id, name, slug )')
    .eq('slug', slug)
    .maybeSingle()

  if (error) throw error
  if (!data?.is_active) return null

  const { fts, ...product } = data // search index, not needed by the page
  return product
})

const fallbackDescription = (name) =>
  `${name} — handcrafted brass product from Moradabad, India. Export enquiries welcome.`

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) return { title: 'Product Not Found' }

  const description = (product.description || fallbackDescription(product.name)).replace(/\s+/g, ' ')

  return pageMetadata({
    title: product.name,
    description: description.length > 160 ? `${description.slice(0, 157).trimEnd()}...` : description,
    path: `/products/${product.slug}`,
    image: product.images?.[0],
  })
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) notFound()

  const supabase = createPublicClient()

  // Fetch related products in parallel
  const { data: related } = await supabase
    .from('products')
    .select(`
      id, name, slug, images,
      categories ( name )
    `)
    .eq('category_id', product.category_id)
    .eq('is_active', true)
    .neq('id', product.id)
    .order('created_at', { ascending: false })
    .limit(3)

  const relatedMapped = (related || []).map((p) => ({
    ...p,
    category_name: p.categories?.name || '',
  }))
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || `${product.name} — handcrafted brass product from Moradabad, India.`,
    image: product.images || [],
    brand: {
      '@type': 'Brand',
      name: 'The Maker',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'The Maker',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Moradabad',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
    },
    material: product.material || 'Brass',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
      <ProductDetail product={product} related={relatedMapped} />
    </>
  )
}