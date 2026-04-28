'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import type { SanityImageSource } from '@sanity/image-url'
import { urlForImage } from '@/sanity/imageUrl'

type ProductCardProps = {
  id: number | string
  name: string
  productCode?: string
  category: string
  displaySize: 'standard' | 'wide' | 'tall' | 'large' | string
  image: SanityImageSource | string
  flags?: string[]
  shortDescription?: string
}

const SIZE_MAP: Record<string, { w: number; h: number }> = {
  standard: { w: 600, h: 600 },
  wide: { w: 1200, h: 600 },
  tall: { w: 600, h: 1200 },
  large: { w: 1200, h: 1200 },
}

export default function ProductCard({
  id,
  name,
  productCode,
  category,
  displaySize,
  image,
  flags = ['New'],
  shortDescription = 'A beautifully crafted piece for elegant spaces, engineered for durability.',
}: ProductCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  let spanClasses = 'col-span-1 row-span-1'
  if (displaySize === 'wide') spanClasses = 'col-span-1 sm:col-span-2 row-span-1'
  if (displaySize === 'tall') spanClasses = 'col-span-1 sm:col-span-1 row-span-1 sm:row-span-2'
  if (displaySize === 'large') spanClasses = 'col-span-1 sm:col-span-2 lg:col-span-2 row-span-1 sm:row-span-2'

  const hasFlip = displaySize !== 'large'

  const isSanityImage = typeof image === 'object' && image !== null
  const { w, h } = SIZE_MAP[displaySize] ?? SIZE_MAP.standard

  return (
    <Link
      href={`/catalog/${id}`}
      className={`group relative border border-black flex flex-col overflow-hidden bg-surface ${spanClasses} focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 h-full w-full perspective-1000 cursor-pointer`}
      aria-label={`${name} in ${category}`}
      onMouseEnter={() => hasFlip && setIsFlipped(true)}
      onMouseLeave={() => hasFlip && setIsFlipped(false)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ease-out flex flex-col ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden flex flex-col">
          {isSanityImage ? (
            <div className="flex-1 relative bg-zinc-100">
              <Image
                src={urlForImage(image).width(w).height(h).fit('crop').auto('format').url()}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              {flags && flags.length > 0 && (
                <div className="absolute top-0 left-0 bg-accent text-white text-xs font-bold px-2 py-1 z-10">
                  {flags[0]}
                </div>
              )}
            </div>
          ) : (
            <div className={`flex-1 ${image} relative`}>
              {flags && flags.length > 0 && (
                <div className="absolute top-0 left-0 bg-accent text-white text-xs font-bold px-2 py-1">
                  {flags[0]}
                </div>
              )}
            </div>
          )}
          <div className="bg-black text-white p-4 shrink-0 flex items-center justify-between gap-3">
            <span className="font-medium truncate">{name}</span>
            {productCode && (
              <span className="shrink-0 text-[0.65rem] font-mono tracking-wider text-white/60 uppercase">
                {productCode}
              </span>
            )}
          </div>
        </div>

        {/* Back Face (Only if it has flip) */}
        {hasFlip && (
          <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col bg-surface">
            <div className="flex-1 p-6 flex flex-col justify-center items-center text-center border-b border-black">
              <span className="text-sm font-semibold tracking-widest text-accent uppercase mb-4">{category}</span>
              <p className="text-text/80 text-sm">{shortDescription}</p>
            </div>
            <div className="bg-black text-white p-4 shrink-0 flex items-center justify-between">
              <span className="font-medium truncate">{name}</span>
              <span className="text-xs">View Details →</span>
            </div>
          </div>
        )}

        {/* Static hover overlay for Large cards that don't flip */}
        {!hasFlip && (
          <div className="absolute inset-0 backface-hidden flex flex-col pointer-events-none">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10" />
          </div>
        )}
      </div>
    </Link>
  )
}
