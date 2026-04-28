import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/client'
import { productBySlugQuery, type ProductDetail } from '@/sanity/queries'
import { urlForImage } from '@/sanity/imageUrl'

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const product = await client.fetch<ProductDetail | null>(productBySlugQuery, { slug })
  if (!product) notFound()

  const hasAsset = (img: unknown): img is { asset: { _ref: string } } =>
    !!img && typeof img === 'object' && 'asset' in img && !!(img as { asset?: unknown }).asset

  const heroSrc = hasAsset(product.heroImage)
    ? urlForImage(product.heroImage).width(1200).height(1200).fit('crop').auto('format').url()
    : null

  const gallery = (product.gallery ?? []).filter(hasAsset)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <Link href="/catalog" className="text-sm text-muted hover:text-accent mb-8 inline-block">
        ← Back to Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="w-full aspect-square bg-zinc-100 border border-black relative overflow-hidden">
            {heroSrc ? (
              <Image
                src={heroSrc}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted">No image yet</div>
            )}
          </div>
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-4">
              {gallery.slice(0, 4).map((g, i) => (
                <div key={i} className="aspect-square bg-zinc-100 border border-black relative overflow-hidden">
                  <Image
                    src={urlForImage(g).width(400).height(400).fit('crop').auto('format').url()}
                    alt={`${product.name} gallery ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 25vw, 12vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {product.category?.name && (
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted mb-3">
              {product.category.name}
            </span>
          )}
          {product.productCode && (
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent mb-2">
              {product.productCode}
            </span>
          )}
          <h1 className="text-3xl md:text-4xl font-serif font-light tracking-tight text-text mb-6">
            {product.name}
          </h1>

          {product.shortDescription && (
            <div className="prose prose-zinc mb-8">
              <p>{product.shortDescription}</p>
            </div>
          )}

          {/* Specs Table */}
          {product.specs && product.specs.length > 0 && (
            <div className="mb-12">
              <h2 className="text-lg font-medium border-b border-border pb-2 mb-4">Specifications</h2>
              <dl className="divide-y divide-border">
                {product.specs.map((spec, i) => (
                  <div key={i} className="py-3 flex justify-between">
                    <dt className="text-muted">{spec.key}</dt>
                    <dd className="font-medium text-text">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Brand Offerings — placeholder until brand data is added */}
          <div>
            <h2 className="text-xl font-serif text-text mb-6">Available Brands</h2>
            <div className="space-y-4">
              <div className="border border-border p-4 bg-surface text-sm text-muted">
                Brand details coming soon.
              </div>
            </div>
          </div>

          {/* Sticky CTA */}
          <div className="mt-12 sticky bottom-4 bg-surface border border-accent p-6 text-center shadow-lg">
            <h3 className="text-lg font-medium mb-2">Interested in this product?</h3>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-surface hover:bg-accent-2 transition-colors w-full sm:w-auto"
            >
              Request a Callback
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
