'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { ContactForm } from '@/components/contact/ContactForm'
import { useContactModal } from '@/contexts/ContactModalContext'

export function ContactModal() {
  const { isOpen, close } = useContactModal()

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, close])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        aria-label="Close contact dialog"
        onClick={close}
      />

      <div
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0c0f1a] p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <h2
          id="contact-modal-title"
          className="pr-8 text-2xl font-bold text-white"
        >
          Get in touch
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Send us a message and we&apos;ll get back to you soon.
        </p>

        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
