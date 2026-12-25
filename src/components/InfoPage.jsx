import Link from 'next/link'
import Breadcrumbs from './Breadcrumbs'
import s from '@/app/faq/faq.module.css'

// A short text page: heading, introduction, titled blocks and one call to action
export default function InfoPage({ path, title, intro, blocks, action }) {
  return (
    <>
      <Breadcrumbs compact items={[{ name: title, href: path }]} />
      <section className={s.section}>
        <h1 className={s.title}>{title}</h1>
        <p className={s.intro}>{intro}</p>
        {blocks.map(([heading, text]) => (
          <div key={heading} className={s.item}>
            <h2 className={s.heading}>{heading}</h2>
            <p className={s.answer}>{text}</p>
          </div>
        ))}
        <p className={s.more}>
          <Link href={action.href}>{action.label}</Link>
        </p>
      </section>
    </>
  )
}
