import { Hero } from '@/components/home/hero'
import { Pricing } from '@/components/home/pricing'
import { Features } from '@/components/home/features'
import { Testimonials } from '@/components/home/testimonials'
import { CTA } from '@/components/home/cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <CTA />
    </>
  )
}
