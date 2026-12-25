import ProductsHero from '@/components/products/ProductsHero'
import ProductsCatalogue from '@/components/products/ProductsCatalogue'
import { createPublicClient } from '@/lib/supabase/public'
import { fetchProductPage } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'

// Category and search URLs are views of this one page, so they share its canonical
export const metadata = pageMetadata({
  title: 'Products',
  description:
    'Browse our full catalogue of handcrafted brass bells, key rings, and handicrafts from Moradabad, India.',
  path: '/products',
})

const first = (value) => (Array.isArray(value) ? value[0] : value)

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams
  const category = first(params.category) || null
  const query = first(params.q) || ''

  const supabase = createPublicClient()
  const [{ data: categories, error }, { products, total }] = await Promise.all([
    supabase.from('categories').select('name, slug').order('name'),
    fetchProductPage(supabase, { category, query }),
  ])
  if (error) throw error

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
