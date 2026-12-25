import { cache } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/Breadcrumbs'
import ProductsHero from '@/components/products/ProductsHero'
import ProductsCatalogue from '@/components/products/ProductsCatalogue'
import { createPublicClient } from '@/lib/supabase/public'
import { fetchProductPage } from '@/lib/products'
import { brassName, CATEGORY_DESCRIPTIONS, listCategories } from '@/lib/categories'
import { pageMetadata } from '@/lib/seo'
import s from '@/components/products/Products.module.css'

export const revalidate = 60
export const generateStaticParams = () => []

const getCategories = cache(() => listCategories(createPublicClient()))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const category = (await getCategories()).find((c) => c.slug === slug)
  if (!category) return { title: 'Category Not Found' }

  const name = brassName(category.name)
  return {
    ...pageMetadata({
      title: `Wholesale ${name}`,
      description: `Handcrafted ${name.toLowerCase()} from Moradabad, India. Browse the range and send a wholesale or export enquiry.`,
      path: `/categories/${slug}`,
    }),
    // Keep empty categories out of search results until they have products
    ...(category.count ? {} : { robots: { index: false, follow: true } }),
  }
}

export default async function CategoryPage({ params }) {
  const { slug } = await params
  const categories = await getCategories()
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const { products, total } = await fetchProductPage(createPublicClient(), { category: slug })
  const description = category.description || CATEGORY_DESCRIPTIONS[slug]

  return (
    <>
      <Breadcrumbs compact items={[{ name: 'Products', href: '/products' }, { name: category.name, href: `/categories/${slug}` }]} />
      <ProductsHero category={brassName(category.name)} description={description} />
      <ProductsCatalogue
        categories={categories}
        activeCategory={slug}
        searchQuery=""
        initialProducts={products}
        total={total}
      />
      <p className={s.info_text} style={{ padding: '0 24px 48px', textAlign: 'center' }}>
        <Link href="/about">Our Heritage and Craftsmanship</Link>
        {' · '}
        <Link href={`/contact?name=${encodeURIComponent(brassName(category.name))}&request=bulk`}>Get a bulk order quote</Link>
      </p>
    </>
  )
}
