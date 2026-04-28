'use client'

import { usePathname } from 'next/navigation'

export default function Footer() {
  const isHome = usePathname() === '/'

  const footerClass = isHome
    ? 'absolute bottom-0 inset-x-0 z-50 bg-transparent text-surface py-4'
    : 'w-full bg-accent text-surface py-6 mt-auto'

  return (
    <footer className={footerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-surface/80">
          © {new Date().getFullYear()} Sevens Hospitality. All rights reserved.
        </p>
        <a href="mailto:contact@sevens.in" className="text-sm text-surface/80 hover:text-surface transition-colors">
          contact@sevens.in
        </a>
      </div>
    </footer>
  )
}
