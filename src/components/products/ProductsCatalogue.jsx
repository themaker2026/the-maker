'use client'

import { useState } from 'react'
import Link, { useLinkStatus } from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { fetchProductPage, PAGE_SIZE } from '@/lib/products'
import ProductCard from './ProductCard'
import s from './Products.module.css'

const productsUrl = (category, query) => {
  if (category && !query) return `/categories/${category}`

  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (query) params.set('q', query)
  return `/products${params.size ? `?${params}` : ''}`
}

// Shows that a tapped filter is loading
function PillLabel({ children }) {
  const { pending } = useLinkStatus()
  return <span style={{ opacity: pending ? 0.5 : 1 }}>{children}</span>
}

export default function ProductsCatalogue({
  categories,
  activeCategory,
  searchQuery,
  initialProducts,
  total,
}) {
  const router = useRouter()
  const view = productsUrl(activeCategory, searchQuery)

  // Products added by "Load More" belong to one filter view only
  const [more, setMore] = useState({ view, items: [] })
  const [loadingMore, setLoadingMore] = useState(false)
  const products = more.view === view ? [...initialProducts, ...more.items] : initialProducts
  const hasMore = products.length < total

  const handleClearSearch = () => {
    router.replace(productsUrl(activeCategory, ''), { scroll: false })
  }

  const handleLoadMore = async () => {
    setLoadingMore(true)
    try {
      const page = await fetchProductPage(createClient(), {
        category: activeCategory,
        query: searchQuery,
        offset: products.length,
      })
      setMore({ view, items: [...products.slice(initialProducts.length), ...page.products] })
    } catch (err) {
      console.error('Fetch products error:', err)
    } finally {
      setLoadingMore(false)
    }
  }

  const pills = [{ name: 'All', slug: null }, ...categories]

  return (
    <section className={s.catalogue}>
      <div className={s.catalogue_inner}>
        <h2 className="visually_hidden">Products</h2>

        {/* Search banner */}
        <AnimatePresence>
          {searchQuery && (
            <motion.div
              className={s.search_banner}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <p className={s.search_banner_text}>
                Search results for{' '}
                <span>&ldquo;{searchQuery}&rdquo;</span>
                {' '}·{' '}
                {`${total} product${total !== 1 ? 's' : ''} found`}
              </p>
              <button
                className={s.search_clear}
                onClick={handleClearSearch}
              >
                Clear ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter bar */}
        <div className={s.filter_bar}>
          <div className={s.filter_hint_mobile}><span aria-hidden="true">&larr; </span>swipe to filter<span aria-hidden="true"> &rarr;</span></div>
          <div className={s.filter_bar_inner}>
            <div className={s.filter_pills}>
              {pills.map((cat) => {
                const isActive = cat.slug === activeCategory ||
                  (cat.slug === null && !activeCategory)
                return (
                  <Link
                    key={cat.name}
                    // Clicking the active category again goes back to All
                    href={productsUrl(isActive ? null : cat.slug, searchQuery)}
                    className={`${s.pill} ${isActive ? s.pill_active : ''}`}
                    replace
                    scroll={false}
                  >
                    <PillLabel>{cat.name}</PillLabel>
                    {isActive && cat.slug && (
                      <span className={s.pill_clear}>×</span>
                    )}
                  </Link>
                )
              })}
            </div>

            <div className={s.filter_right}>
              <span className={s.result_count}>
                {`${total} product${total !== 1 ? 's' : ''}`}
              </span>
              <span className={s.filter_divider}>|</span>
              <button className={s.sort_btn}>
                Sort: Newest &uarr;
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className={s.grid}>
            <div className={s.empty}>
              <div className={s.empty_icon}>
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                  <ellipse
                    cx="24" cy="30" rx="14" ry="16"
                    fill="#BFC6C4" opacity="0.5"
                  />
                  <ellipse
                    cx="24" cy="20" rx="10" ry="8"
                    fill="#BFC6C4" opacity="0.4"
                  />
                  <ellipse
                    cx="24" cy="13" rx="6" ry="4.5"
                    fill="#BFC6C4" opacity="0.3"
                  />
                </svg>
              </div>
              <h2 className={s.empty_title}>No products found</h2>
              <p className={s.empty_body}>
                {searchQuery
                  ? `No results for "${searchQuery}". Try a different search or browse all categories.`
                  : 'No products in this category yet. Check back soon.'}
              </p>
              <button
                className={s.empty_btn}
                onClick={() => router.replace('/products', { scroll: false })}
              >
                View All Products
              </button>
            </div>
          </div>
        ) : (
          <div className={s.grid}>
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} eager={i < 4} />
            ))}
          </div>
        )}

        {/* Bottom section */}
        {products.length > 0 && (
          <div className={s.catalogue_footer}>
            {hasMore && (
              <button
                className={s.load_more_btn}
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading...' : 'Load More Products'}
              </button>
            )}

            {!activeCategory && !searchQuery ? (
              <div className={s.info_banner}>
                Showing all {total} product{total !== 1 ? 's' : ''} &middot; Click a category to filter
              </div>
            ) : (
              <div className={s.info_text}>
                Showing {products.length} of {total} result{total !== 1 ? 's' : ''} {activeCategory ? `in ${categories.find(c => c.slug === activeCategory)?.name || 'Category'}` : `for "${searchQuery}"`}
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  )
}