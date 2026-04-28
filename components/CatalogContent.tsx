'use client'

import { useMemo, useState } from 'react'
import type { SanityImageSource } from '@sanity/image-url'
import ProductCard from './ProductCard'
import CatalogFilter from './CatalogFilter'

export type CatalogProduct = {
  id: number | string
  slug?: string
  name: string
  productCode?: string
  category: { name: string; slug?: string } | string
  displaySize: 'standard' | 'wide' | 'tall' | 'large' | string
  image: SanityImageSource | string
  flags?: string[]
  shortDescription?: string
}

function categoryName(c: CatalogProduct['category']): string {
  return typeof c === 'string' ? c : c?.name ?? 'Uncategorized'
}

export default function CatalogContent({ products }: { products: CatalogProduct[] }) {
  const [selected, setSelected] = useState<string[]>([])
  const [query, setQuery] = useState('')

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => categoryName(p.category)))).sort(),
    [products]
  )

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase()
    const visible = products.filter((p) => {
      if (selected.length > 0 && !selected.includes(categoryName(p.category))) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        categoryName(p.category).toLowerCase().includes(q) ||
        p.productCode?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q)
      )
    })

    const map = new Map<string, CatalogProduct[]>()
    for (const p of visible) {
      const key = categoryName(p.category)
      const list = map.get(key)
      if (list) list.push(p)
      else map.set(key, [p])
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b))
  }, [products, selected, query])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="flex items-end justify-between gap-4 flex-wrap mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-text mb-3">
            Catalog
          </h1>
          <p className="text-muted max-w-2xl">
            Browse our collection of curated products.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="pl-9 pr-3 py-2 border border-border bg-surface text-text text-sm placeholder:text-muted focus:outline-none focus:border-text/40 w-56"
            />
          </div>
          <CatalogFilter categories={categories} selected={selected} onChange={setSelected} />
        </div>
      </div>

      {grouped.length === 0 ? (
        <p className="text-muted text-center py-20">
          No products match the selected filters.
        </p>
      ) : (
        <div className="space-y-16">
          {grouped.map(([category, items]) => (
            <section key={category} aria-labelledby={`cat-${category}`}>
              <div className="mb-6">
                <h2
                  id={`cat-${category}`}
                  className="text-2xl md:text-3xl font-serif font-light tracking-tight text-text"
                >
                  {category}
                </h2>
                <div className="mt-2 h-px w-12 bg-text/40" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 grid-flow-dense auto-rows-[300px]">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.slug ?? product.id}
                    name={product.name}
                    productCode={product.productCode}
                    category={categoryName(product.category)}
                    displaySize={product.displaySize}
                    image={product.image}
                    flags={product.flags}
                    shortDescription={product.shortDescription}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
