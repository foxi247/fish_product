import HeroBanner from '@/components/website/HeroBanner'
import FeaturedProducts from '@/components/website/FeaturedProducts'
import PromotionsBanner from '@/components/website/PromotionsBanner'
import ReviewsSection from '@/components/website/ReviewsSection'
import ContactSection from '@/components/website/ContactSection'
import AboutSection from '@/components/website/AboutSection'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedProducts />
      <PromotionsBanner />
      <AboutSection />
      <ReviewsSection />
      <ContactSection />
    </>
  )
}
