'use client'

import { useLoginModal } from '@/contexts/LoginModalContext'
import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface LoginTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function LoginTrigger({
  children,
  className,
  type = 'button',
  onClick,
  ...props
}: LoginTriggerProps) {
  const { open } = useLoginModal()

  return (
    <button
      type={type}
      className={cn(className)}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) open()
      }}
      {...props}
    >
      {children}
    </button>
  )
}
