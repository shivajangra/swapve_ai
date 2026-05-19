'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLoginModal } from '@/contexts/LoginModalContext'

export function LoginPageClient() {
  const router = useRouter()
  const { open } = useLoginModal()

  useEffect(() => {
    open()
    router.replace('/')
  }, [open, router])

  return null
}
