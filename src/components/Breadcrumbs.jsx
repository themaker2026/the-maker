import { Fragment } from 'react'
import Link from 'next/link'
import { jsonLd } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import s from '@/components/product/Product.module.css'

// items: [{ name, href }], the last one being the current page
export default function Breadcrumbs({ items, compact = false }) {
  const trail = [{ name: 'Home', href: '/' }, ...items]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.href === '/' ? SITE_URL : `${SITE_URL}${item.href}`,
    })),
  }

  return (
    <nav className={s.breadcrumb} style={compact ? { paddingTop: 20, paddingBottom: 12 } : undefined} aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {trail.map((item, i) => (
        <Fragment key={item.href}>
          {i > 0 && <span className={s.breadcrumb_sep} aria-hidden="true">/</span>}
          {i < trail.length - 1 ? (
            <Link href={item.href} className={s.breadcrumb_link}>{item.name}</Link>
          ) : (
            <span className={s.breadcrumb_current} aria-current="page">{item.name}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
