import Image from 'next/image'

export function HeroIllustration() {
  return (
    <div className="relative h-[300px] w-full sm:h-[380px] lg:absolute lg:inset-0 lg:h-full">
      <div
        className="absolute inset-0 overflow-hidden lg:-right-2 lg:w-[calc(100%+0.5rem)]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 100%)',
        }}
      >
        <Image
          src="/main_banner.webp"
          alt="swapVe AI platform — connected services around a central hub"
          fill
          priority
          quality={90}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="origin-right object-contain object-right lg:scale-[1.06]"
        />
      </div>
    </div>
  )
}
