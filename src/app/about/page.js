import Breadcrumbs from '@/components/Breadcrumbs'
import AboutHero from '@/components/about/AboutHero'
import FounderStory from '@/components/about/FounderStory'
import CraftProcess from '@/components/about/CraftProcess'
import PhotoStrip from '@/components/about/PhotoStrip'
import MissionStatement from '@/components/about/MissionStatement'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Brass Craftsmanship in Moradabad: Our Story',
  description:
    "How The Maker brings brass craftsmanship from Moradabad, India's brass city, to wholesale buyers around the world.",
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs compact items={[{ name: 'About', href: '/about' }]} />
      <AboutHero />
      <FounderStory />
      <CraftProcess />
      <PhotoStrip />
      <MissionStatement />
    </>
  )
}