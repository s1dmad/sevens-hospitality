'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  categories: string[]
  selected: string[]
  onChange: (next: string[]) => void
}

export default function CatalogFilter({ categories, selected, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = (cat: string) => {
    onChange(
      selected.includes(cat)
        ? selected.filter((c) => c !== cat)
        : [...selected, cat]
    )
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-surface text-text text-sm font-medium hover:border-text/40 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="10" y1="18" x2="14" y2="18" />
        </svg>
        Filter
        {selected.length > 0 && (
          <span className="ml-1 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 bg-accent text-surface text-xs font-semibold rounded-full">
            {selected.length}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-64 bg-surface border border-border shadow-lg z-40"
        >
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted border-b border-border">
            Categories
          </div>
          <ul className="max-h-72 overflow-auto py-1">
            {categories.map((cat) => {
              const checked = selected.includes(cat)
              return (
                <li key={cat}>
                  <label className="flex items-center gap-3 px-3 py-2 hover:bg-bg cursor-pointer text-sm text-text">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(cat)}
                      className="h-4 w-4 accent-accent"
                    />
                    {cat}
                  </label>
                </li>
              )
            })}
          </ul>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="w-full px-3 py-2 text-xs font-medium text-accent hover:bg-bg border-t border-border text-left"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  )
}
