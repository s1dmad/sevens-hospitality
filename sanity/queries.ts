import type { SanityImageSource } from '@sanity/image-url'

export const catalogListQuery = `*[_type == "product"] | order(order asc, name asc) {
  _id,
  name,
  productCode,
  "slug": slug.current,
  displaySize,
  flags,
  shortDescription,
  heroImage,
  "category": category->{
    name,
    "slug": slug.current
  }
}`

export const productBySlugQuery = `*[_type == "product" && slug.current == $slug][0]{
  _id,
  name,
  productCode,
  "slug": slug.current,
  displaySize,
  flags,
  shortDescription,
  longDescription,
  specs,
  heroImage,
  gallery,
  "category": category->{
    name,
    "slug": slug.current
  }
}`

export type CatalogProduct = {
  _id: string
  name: string
  productCode?: string
  slug: string
  displaySize?: 'standard' | 'wide' | 'tall' | 'large'
  flags?: string[]
  shortDescription?: string
  heroImage?: SanityImageSource
  category: {
    name: string
    slug: string
  } | null
}

export type ProductDetail = CatalogProduct & {
  longDescription?: unknown[]
  specs?: { key?: string; value?: string }[]
  gallery?: SanityImageSource[]
}
