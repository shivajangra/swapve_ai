import { Lock } from 'lucide-react'
import { LoginTrigger } from '@/components/auth/LoginTrigger'

export function CTABanner() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-accent px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute -right-8 top-0 h-full w-1/2 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.35) 1.5px, transparent 1.5px)',
              backgroundSize: '18px 18px',
            }}
            aria-hidden
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to build something amazing?
              </h2>
              <p className="mt-3 text-base text-white/85 sm:text-lg">
                Login to access all services and start automating your ideas
                today.
              </p>
            </div>

            <LoginTrigger className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-accent shadow-md transition hover:bg-gray-50">
              <Lock className="h-4 w-4" />
              Login to Access
            </LoginTrigger>
          </div>
        </div>
      </div>
    </section>
  )
}
