'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Header() {
  const isHome = usePathname() === '/'

  const headerClass = isHome
    ? 'absolute top-0 inset-x-0 z-50 bg-transparent'
    : 'sticky top-0 z-50 w-full border-b border-border bg-surface'

  const linkClass = isHome
    ? 'text-surface hover:text-accent-2 transition-colors'
    : 'text-text hover:text-accent transition-colors'

  const ctaClass = isHome
    ? 'px-4 py-2 border border-surface text-surface hover:bg-surface/10 transition-colors'
    : 'px-4 py-2 bg-accent text-surface hover:bg-accent-2 transition-colors rounded-none'

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <Image src="/logo.png" alt="Sevens Logo" width={150} height={50} className="object-contain h-10 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className={linkClass}>
            Home
          </Link>
          <Link href="/catalog" className={linkClass}>
            Catalog
          </Link>
          <Link href="/contact" className={ctaClass}>
            Callback
          </Link>
        </nav>
      </div>
    </header>
  )
}
