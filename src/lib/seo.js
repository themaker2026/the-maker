import { SITE_NAME, SITE_URL } from './site'

const DEFAULT_TITLE = 'The Maker — Premium Brass Handicrafts from Moradabad'
const DEFAULT_IMAGE = { url: '/NewHomeBell.webp', width: 1366, height: 768, alt: DEFAULT_TITLE }

// Next.js replaces (does not merge) openGraph and twitter between layouts and pages,
// so every page needs the full set.
export function pageMetadata({ title, description, path, image }) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  const images = [image ? { url: image, alt: fullTitle } : DEFAULT_IMAGE]

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_IN', siteName: SITE_NAME, url, title: fullTitle, description, images },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  }
}

// JSON.stringify does not escape "<", so text containing </script> would break out of the tag
export function jsonLd(data) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}
