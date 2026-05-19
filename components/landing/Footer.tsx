'use client'

import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Github, Instagram, Linkedin, Send, Twitter, Youtube } from 'lucide-react'
import { footerLinks, socialLinks } from '@/data/site'
import { useContactModal } from '@/contexts/ContactModalContext'

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
}

type FooterLinkItem = {
  label: string
  href: string
  external?: boolean
  openContact?: boolean
}

const linkClass =
  'text-sm text-gray-400 transition hover:text-white'

function FooterLink({ link }: { link: FooterLinkItem }) {
  const { open } = useContactModal()

  if (link.openContact) {
    return (
      <button type="button" onClick={open} className={linkClass}>
        {link.label}
      </button>
    )
  }

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {link.label}
      </a>
    )
  }

  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: FooterLinkItem[]
}) {
  return (
    <div>
      <h3 className="font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink link={link} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#0c0f1a] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo size="sm" />
              <span className="text-xl font-bold text-white">
                swap<span className="text-accent-light">Ve</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              All-in-one AI platform to automate, communicate and grow your
              business.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-400 transition hover:bg-white/15 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <FooterColumn title="Platform" links={footerLinks.platform} />
          <FooterColumn title="Company" links={footerLinks.company} />

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-white">Newsletter</h3>
            <p className="mt-4 text-sm text-gray-400">
              Stay updated with our latest features and updates.
            </p>
            <form
              className="mt-4 flex overflow-hidden rounded-xl border border-white/10 bg-white/5"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center justify-center bg-accent px-3.5 text-white transition hover:bg-accent-dark"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © 2026 swapVe. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
