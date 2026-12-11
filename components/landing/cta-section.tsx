import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { KoopiLogo } from './koopi-logo'

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28" aria-labelledby="last-heading">
      <div className="home-final">
        <KoopiLogo />
        <h2 id="last-heading" className="home-section-title text-balance">Give your shop a link of its own.</h2>
        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">See how to set up a storefront for the customers who already follow you.</p>
        <Link className="home-pill home-nav-cta" href="/signup">Try free <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}
