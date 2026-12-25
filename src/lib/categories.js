// Categories with the number of products a visitor can actually see in each
export async function listCategories(supabase) {
  const [categories, products] = await Promise.all([
    supabase.from('categories').select('name, slug, description').order('name'),
    supabase.from('products').select('categories ( slug )').eq('is_active', true),
  ])
  if (categories.error || products.error) throw categories.error || products.error

  return categories.data.map((c) => ({
    ...c,
    count: products.data.filter((p) => p.categories?.slug === c.slug).length,
  }))
}

// "Bells" -> "Brass Bells", "Brass Handicrafts" stays as it is
export const brassName = (name) => (/brass/i.test(name) ? name : `Brass ${name}`)

// The client's wording for the three main categories
export const CATEGORY_DESCRIPTIONS = {
  bells: 'Temple bells, wind chimes, and decorative brass bells — crafted for sound, built for export.',
  'key-rings': 'Elephant, mandala, and heritage motif brass key rings — intricate designs made for gifting and retail.',
  'brass-handicrafts': 'Diyas, figurines, and decorative items — each piece a reflection of traditional Indian craftsmanship.',
}
