import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { HeaderAuth } from '@/components/layout/HeaderAuth'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo size="sm" priority />
          <span className="text-xl font-bold tracking-tight text-gray-900">
            swap<span className="text-accent">Ve</span>
          </span>
        </Link>

        <HeaderAuth />
      </div>
    </header>
  )
}
