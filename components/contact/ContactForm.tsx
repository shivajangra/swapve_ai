'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  contactFormSchema,
  type ContactFormValues,
} from '@/lib/schemas/contact'
import { cn } from '@/lib/utils'

const fieldClass =
  'w-full rounded-xl border bg-[#151b2e] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none ring-accent/30 transition focus:ring-2'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', message: '' },
  })

  const onSubmit = async (data: ContactFormValues) => {
    setStatus('idle')
    setServerMessage(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const payload = (await res.json()) as {
        ok?: boolean
        error?: string
      }

      if (!res.ok) {
        setStatus('error')
        setServerMessage(
          payload.error || 'Something went wrong. Please try again.'
        )
        return
      }

      setStatus('success')
      reset()
      window.setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
      setServerMessage('Network error. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
      <div>
        <label className="sr-only" htmlFor="contact-name">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder="Your Name"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={cn(
            fieldClass,
            'border-white/10 focus:border-accent/40',
            errors.name && 'border-red-400/50 focus:border-red-400/60'
          )}
          {...register('name')}
        />
        {errors.name ? (
          <p id="contact-name-error" className="mt-1.5 text-xs text-red-300">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="sr-only" htmlFor="contact-email">
          Your Email
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="Your Email"
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={cn(
            fieldClass,
            'border-white/10 focus:border-accent/40',
            errors.email && 'border-red-400/50 focus:border-red-400/60'
          )}
          {...register('email')}
        />
        {errors.email ? (
          <p id="contact-email-error" className="mt-1.5 text-xs text-red-300">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="sr-only" htmlFor="contact-message">
          Leave a Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Leave a Message"
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? 'contact-message-error' : undefined
          }
          className={cn(
            fieldClass,
            'resize-none border-white/10 focus:border-accent/40',
            errors.message && 'border-red-400/50 focus:border-red-400/60'
          )}
          {...register('message')}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-300">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {status === 'error' && serverMessage ? (
        <p className="text-xs text-red-300" role="alert">
          {serverMessage}
        </p>
      ) : null}
      {status === 'success' ? (
        <p className="text-xs text-emerald-300" role="status">
          Thanks — your message was saved.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-gradient-to-r from-accent to-accent-dark py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
