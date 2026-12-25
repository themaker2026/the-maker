import { permanentRedirect } from 'next/navigation'
import ProductsHero from '@/components/products/ProductsHero'
import ProductsCatalogue from '@/components/products/ProductsCatalogue'
import { createPublicClient } from '@/lib/supabase/public'
import { fetchProductPage } from '@/lib/products'
import { listCategories } from '@/lib/categories'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Brass Bells, Key Rings & Handicrafts',
  description:
    'Browse handcrafted brass bells, key rings and handicrafts from Moradabad, India, and send an enquiry for wholesale or export orders.',
  path: '/products',
})

const first = (value) => (Array.isArray(value) ? value[0] : value)

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams
  const category = first(params.category) || null
  const query = first(params.q) || ''

  const supabase = createPublicClient()
  const categories = await listCategories(supabase)

  // Categories have their own pages; keep old links and indexed addresses working
  const match = category && categories.find((c) => c.slug === category)
  if (match && !query) permanentRedirect(`/categories/${match.slug}`)

  const { products, total } = await fetchProductPage(supabase, { category, query })

  return (
    <>
      <ProductsHero />
      <ProductsCatalogue
        categories={categories}
        activeCategory={category}
        searchQuery={query}
        initialProducts={products}
        total={total}
      />
    </>
  )
}
