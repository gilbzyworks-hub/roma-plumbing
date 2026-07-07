import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { FloatingCTA } from '@/components/shared/FloatingCTA'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Services } from '@/components/sections/Services'
import { Emergency } from '@/components/sections/Emergency'
import { WhyUs } from '@/components/sections/WhyUs'
import { Process } from '@/components/sections/Process'
import { BeforeAfter } from '@/components/sections/BeforeAfter'
import { Reviews } from '@/components/sections/Reviews'
import { ServiceAreas } from '@/components/sections/ServiceAreas'
import { FAQ } from '@/components/sections/FAQ'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main className="relative">
        <Hero />
        <TrustBar />
        <Services />
        <Emergency />
        <WhyUs />
        <Process />
        <BeforeAfter />
        <Reviews />
        <ServiceAreas />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
