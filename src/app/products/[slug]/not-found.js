import Link from 'next/link'
import s from '@/components/products/Products.module.css'

export default function ProductNotFound() {
  return (
    <section className={s.catalogue}>
      <div className={s.empty}>
        <h1 className={s.empty_title}>Product not found</h1>
        <p className={s.empty_body}>This product is no longer available. Browse our current catalogue instead.</p>
        <Link href="/products" className={s.empty_btn}>View All Products</Link>
      </div>
    </section>
  )
}
