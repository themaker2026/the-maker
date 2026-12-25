import { createPublicClient } from '@/lib/supabase/public'
import { SITE_URL } from '@/lib/site'

export const revalidate = 60

export default async function sitemap() {
  const { data: products, error } = await createPublicClient()
    .from('products')
    .select('slug, updated_at, categories ( slug )')
    .eq('is_active', true)

  // Keep the last good sitemap rather than publishing one with no products
  if (error) throw error

  // Only pages that are their own canonical: empty categories and searches are not
  const categories = [...new Set(products.map((p) => p.categories?.slug).filter(Boolean))]

  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/products` },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/faq` },
    { url: `${SITE_URL}/trade` },
    { url: `${SITE_URL}/buying-guide` },
    ...categories.map((slug) => ({ url: `${SITE_URL}/categories/${slug}` })),
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      ...(product.updated_at ? { lastModified: new Date(product.updated_at) } : {}),
    })),
  ]
}
