'use client'

import dynamic from 'next/dynamic'
import { AuthSessionProvider } from '@/components/providers/AuthSessionProvider'
import { ContactModalProvider, useContactModal } from '@/contexts/ContactModalContext'
import { LoginModalProvider, useLoginModal } from '@/contexts/LoginModalContext'
import type { ReactNode } from 'react'

const LoginModal = dynamic(
  () =>
    import('@/components/auth/LoginModal').then((mod) => ({
      default: mod.LoginModal,
    })),
  { ssr: false }
)

const ContactModal = dynamic(
  () =>
    import('@/components/contact/ContactModal').then((mod) => ({
      default: mod.ContactModal,
    })),
  { ssr: false }
)

function LoginModalHost() {
  const { isOpen } = useLoginModal()
  if (!isOpen) return null
  return <LoginModal />
}

function ContactModalHost() {
  const { isOpen } = useContactModal()
  if (!isOpen) return null
  return <ContactModal />
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthSessionProvider>
      <LoginModalProvider>
        <ContactModalProvider>
          {children}
          <LoginModalHost />
          <ContactModalHost />
        </ContactModalProvider>
      </LoginModalProvider>
    </AuthSessionProvider>
  )
}
