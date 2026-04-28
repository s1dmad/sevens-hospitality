import Link from 'next/link'
import HeroBackground from '@/components/HeroBackground'

export default function Home() {
  return (
    <section className="relative h-dvh w-full flex items-center justify-center text-surface overflow-hidden">
      <HeroBackground />
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <span className="mb-6 text-[0.7rem] uppercase tracking-[0.4em] text-surface/70">
          Sevens Hospitality
        </span>
        <h1 className="font-serif font-light tracking-tight text-5xl md:text-7xl leading-[1.05] mb-8">
          Curated <em className="italic font-normal">excellence</em>
          <br />
          for hospitality.
        </h1>
        <p className="text-base md:text-lg max-w-xl text-surface/85 mb-12 leading-relaxed">
          The finest tapware, lighting, and accessories — supplied to premium hotels and establishments worldwide.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/catalog"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-surface text-text text-sm font-medium uppercase tracking-[0.2em] hover:bg-accent hover:text-surface transition-colors"
          >
            Explore catalog
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-surface/40 bg-surface/5 backdrop-blur-sm text-surface text-sm font-medium uppercase tracking-[0.2em] hover:bg-surface/15 transition-colors"
          >
            Request callback
          </Link>
        </div>
      </div>
    </section>
  )
}
