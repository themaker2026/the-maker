'use client'

import Link from 'next/link'
import s from '@/components/products/Products.module.css'

export default function ProductsError({ retry }) {
  return (
    <section className={s.catalogue}>
      <div className={s.empty}>
        <h1 className={s.empty_title}>We could not load this page</h1>
        <p className={s.empty_body}>
          Please try again. You can also <Link href="/contact">send us an enquiry</Link>.
        </p>
        <button className={s.empty_btn} onClick={() => retry()}>Try Again</button>
      </div>
    </section>
  )
}
