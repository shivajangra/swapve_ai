import { heroFeatures } from '@/data/services'
import { FeatureItem } from './FeatureItem'
import { HeroIllustration } from './HeroIllustration'

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16"
      style={{
        background: '#f6f4fe',
      }}
    >
      {/* Main container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left + right columns */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8 xl:gap-12">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-[3.25rem]">
              Powerful AI Tools
              <span className="mt-1 block text-gradient">All in One Platform</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-500">
              Explore our suite of AI-powered services built to automate,
              communicate, and grow your business.
            </p>

            <ul className="mt-10 space-y-6">
              {heroFeatures.map((feature) => (
                <FeatureItem key={feature.title} {...feature} />
              ))}
            </ul>
          </div>

          <div className="relative w-full lg:min-h-[480px]">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
