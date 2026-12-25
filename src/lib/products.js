export const PAGE_SIZE = 8

export const withCategoryName = (rows) =>
  (rows || []).map((p) => ({ ...p, category_name: p.categories?.name || '' }))

// One page of the catalogue. Used by the server for the first page and by the browser for "Load More".
export async function fetchProductPage(supabase, { category, query, offset = 0 }) {
  let q = supabase
    .from('products')
    .select('id, name, slug, images, categories ( name, slug )', { count: 'exact' })
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .range(offset, offset + PAGE_SIZE - 1)

  if (category) {
    const { data, error } = await supabase.from('categories').select('id').eq('slug', category).maybeSingle()
    if (error) throw error
    if (data) q = q.eq('category_id', data.id)
  }

  if (query?.trim()) {
    q = q.textSearch('fts', query.trim(), { type: 'websearch' })
  }

  const { data, count, error } = await q
  if (error) throw error

  return { products: withCategoryName(data), total: count || 0 }
}
