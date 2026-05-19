import Image from 'next/image'
import { highlights } from '@/data/site'

export function Highlights() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-100 bg-gray-50/90 p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`flex gap-4 sm:px-4 lg:px-6 ${
                  index < highlights.length - 1
                    ? 'lg:border-r lg:border-gray-200'
                    : ''
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f3f0ff] p-2">
                  <Image
                    src={item.image}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
