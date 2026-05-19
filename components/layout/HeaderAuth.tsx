'use client'

import { LogOut, User } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { LoginTrigger } from '@/components/auth/LoginTrigger'

export function HeaderAuth() {
  const { data: session, status } = useSession()
  const user = session?.user

  async function handleLogout() {
    await signOut({ redirect: false })
  }

  if (status === 'loading') {
    return (
      <span className="inline-flex items-center gap-2 rounded-xl bg-accent/60 px-5 py-2.5 text-sm font-semibold text-white">
        <User className="h-4 w-4" />
        …
      </span>
    )
  }

  if (user?.email) {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-gray-600 sm:inline">
          {user.name ?? user.email}
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    )
  }

  return (
    <LoginTrigger className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
      <User className="h-4 w-4" />
      Login
    </LoginTrigger>
  )
}
