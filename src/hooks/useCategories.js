'use client'

import { useState, useEffect } from 'react'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      // Loaded on demand so the database library does not delay the first render
      const { createClient } = await import('@/lib/supabase/client')
      const supabase = createClient()
      const { data } = await supabase
        .from('categories')
        .select(`
          id, name, slug, description,
          products(count)
        `)
        .order('display_order', { ascending: true })

      if (data) {
        const mapped = data.map((cat) => ({
          ...cat,
          product_count: cat.products?.[0]?.count || 0,
        }))
        setCategories(mapped)
      }
      setLoading(false)
    }

    // Safari has no requestIdleCallback
    if (!window.requestIdleCallback) {
      const timer = setTimeout(fetchCategories, 200)
      return () => clearTimeout(timer)
    }
    const idle = window.requestIdleCallback(fetchCategories, { timeout: 2000 })
    return () => window.cancelIdleCallback(idle)
  }, [])

  return { categories, loading }
}