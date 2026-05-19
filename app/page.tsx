import { Header } from '@/components/layout/Header'
import { CTABanner } from '@/components/landing/CTABanner'
import { Footer } from '@/components/landing/Footer'
import { Hero } from '@/components/landing/Hero'
import { Highlights } from '@/components/landing/Highlights'
import { Services } from '@/components/landing/Services'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Highlights />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
