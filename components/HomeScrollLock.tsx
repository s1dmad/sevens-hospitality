'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function HomeScrollLock() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname === '/') {
      document.body.classList.add('overflow-hidden')
      return () => document.body.classList.remove('overflow-hidden')
    }
  }, [pathname])

  return null
}
