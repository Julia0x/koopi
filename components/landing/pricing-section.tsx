import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'

const plans = [
  { key: 'free', name: 'Free', price: '0', description: 'For your first products and your first orders.', features: ['Up to 10 products', 'Shareable storefront link', 'Cash on delivery'], action: 'Try free' },
  { key: 'starter', name: 'Starter', price: '1,490', description: 'For small shops ready for a larger catalog.', features: ['Up to 50 products', 'Product collections', 'Custom storefront colors'], action: 'Explore Starter' },
  { key: 'growth', name: 'Growth', price: '3,490', description: 'For busy sellers managing regular orders.', features: ['Up to 250 products', 'Custom domain support', 'Discount codes'], action: 'Explore Growth' },
  { key: 'pro', name: 'Pro', price: '6,990', description: 'For established stores with bigger catalogs.', features: ['Unlimited products', 'Staff access', 'Priority support'], action: 'Explore Pro' },
] as const

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="home-pricing relative py-20 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:px-12">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">Pricing preview</p>
          <h2 id="pricing-heading" className="home-section-title text-balance">Start free. Upgrade when you need to.</h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">Four proposed plans for Sri Lankan sellers. Prices are in LKR and this preview won&apos;t charge you.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <li key={plan.key} className="home-plan" data-featured={plan.key === 'growth'}>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
                <p className="home-plan-detail min-h-12 text-sm leading-relaxed">{plan.description}</p>
              </div>
              <p className="flex flex-wrap items-baseline gap-1.5">
                <span className="text-sm font-medium">LKR</span>
                <span className="text-4xl font-medium tracking-[-.065em]">{plan.price}</span>
                <span className="home-plan-detail text-sm">/ month</span>
              </p>
              <ul className="home-plan-features flex flex-1 flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li className="flex items-start gap-2.5" key={feature}><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{feature}</li>
                ))}
              </ul>
              <Link className="home-plan-action" href={plan.key === 'free' ? '/signup' : `/signup?plan=${plan.key}`}>
                {plan.action} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
