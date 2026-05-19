import Image from 'next/image'
import { Lock } from 'lucide-react'
import { LoginTrigger } from '@/components/auth/LoginTrigger'
import type { Service } from '@/data/services'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  service: Service
}

const badgeStyles = {
  popular: 'bg-brand-100 text-brand-700',
  new: 'bg-emerald-100 text-emerald-700',
}

const badgeLabels = {
  popular: 'POPULAR',
  new: 'NEW',
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { image, badge, title, description, id } = service

  return (
    <article
      className={cn(
        'group flex flex-col rounded-2xl border border-gray-200 bg-white p-6',
        'transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover'
      )}
    >
      <div className="mb-4">
        <Image
          src={image}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          className="h-12 w-12 object-contain"
        />
      </div>

      <div className="mb-2 flex flex-wrap items-center gap-2">
        <h3 className="font-semibold text-gray-900">
          {id}. {title}
        </h3>
        {badge && (
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
              badgeStyles[badge]
            )}
          >
            {badgeLabels[badge]}
          </span>
        )}
      </div>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-500">
        {description}
      </p>

      <LoginTrigger
        className={cn(
          'inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-accent/40 px-4 py-2.5',
          'text-sm font-semibold text-accent transition',
          'group-hover:border-accent group-hover:bg-accent group-hover:text-white'
        )}
      >
        <Lock className="h-4 w-4" />
        Login to Access
      </LoginTrigger>
    </article>
  )
}
