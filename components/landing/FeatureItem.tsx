import Image from 'next/image'

interface FeatureItemProps {
  image: string
  title: string
  description: string
}

export function FeatureItem({ image, title, description }: FeatureItemProps) {
  return (
    <li className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3f0ff] p-1.5">
        <Image
          src={image}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          className="h-9 w-9 object-contain"
        />
      </div>
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-gray-500">
          {description}
        </p>
      </div>
    </li>
  )
}
