import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  priority?: boolean
}

const sizes = {
  sm: 36,
  md: 48,
  lg: 64,
}

export function Logo({ size = 'md', className, priority = false }: LogoProps) {
  const px = sizes[size]

  return (
    <Image
      src="/logo_s.png"
      alt="swapVe logo"
      width={px}
      height={px}
      className={cn('shrink-0 object-contain', className)}
      priority={priority}
    />
  )
}
