import CatalogContent, { type CatalogProduct } from '@/components/CatalogContent'
import { client } from '@/sanity/client'
import { catalogListQuery, type CatalogProduct as LiveProduct } from '@/sanity/queries'

export const metadata = {
  title: 'Catalog | Sevens Hospitality',
}

const MOCK_PRODUCTS: CatalogProduct[] = [
  { id: 1, name: 'Brass Gooseneck Mixer', category: 'Taps', displaySize: 'standard', image: 'bg-zinc-200' },
  { id: 2, name: 'Ceramic Basin', category: 'Basins', displaySize: 'wide', image: 'bg-zinc-300' },
  { id: 3, name: 'Pendant Light', category: 'Lighting', displaySize: 'tall', image: 'bg-zinc-200' },
  { id: 4, name: 'Freestanding Bath', category: 'Baths', displaySize: 'large', image: 'bg-zinc-300' },
  { id: 5, name: 'Wall Sconce', category: 'Lighting', displaySize: 'standard', image: 'bg-zinc-200' },
]

function liveToCatalog(p: LiveProduct): CatalogProduct {
  return {
    id: p._id,
    slug: p.slug,
    name: p.name,
    productCode: p.productCode,
    category: p.category ?? { name: 'Uncategorized' },
    displaySize: p.displaySize ?? 'standard',
    image: p.heroImage ?? 'bg-zinc-200',
    flags: p.flags,
    shortDescription: p.shortDescription,
  }
}

export default async function CatalogPage() {
  let products: CatalogProduct[] = MOCK_PRODUCTS

  try {
    const live = await client.fetch<LiveProduct[]>(catalogListQuery)
    if (live && live.length > 0) {
      products = live.map(liveToCatalog)
    }
  } catch (err) {
    console.error('[catalog] Sanity fetch failed, using mock fallback:', err)
  }

  return <CatalogContent products={products} />
}
