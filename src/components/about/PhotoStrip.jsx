import Image from 'next/image'
import s from './About.module.css'

const SLOTS = [
  { label: 'Workshop interior', alt: 'Brass workshop interior with craftsmen at their benches', image: '/WorkShopInterior.webp' },
  { label: 'Artisan at work', alt: 'Craftsman polishing a brass piece on a buffing wheel', image: '/ArtisanAtWork.webp' },
  { label: 'Finished products', alt: 'Finished brass bells and key rings beside The Maker packaging', image: '/FinishedProducts.webp' },
]

export default function PhotoStrip() {
  return (
    <section className={s.strip}>
      <div className={s.strip_inner}>
        {SLOTS.map((slot) => (
          <div key={slot.label} className={s.strip_slot} style={{ position: 'relative' }}>
            <Image
              src={slot.image}
              alt={slot.alt}
              fill
              sizes="(max-width: 900px) 100vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}