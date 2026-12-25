import AboutHero from '@/components/about/AboutHero'
import FounderStory from '@/components/about/FounderStory'
import CraftProcess from '@/components/about/CraftProcess'
import PhotoStrip from '@/components/about/PhotoStrip'
import MissionStatement from '@/components/about/MissionStatement'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Based in Moradabad — the Brass City of India — The Maker exports premium handcrafted brass products to buyers worldwide.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FounderStory />
      <CraftProcess />
      <PhotoStrip />
      <MissionStatement />
    </>
  )
}