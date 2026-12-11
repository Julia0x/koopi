import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ShopOnboarding } from '@/components/account/shop-onboarding'
import { KoopiLogo } from '@/components/landing/koopi-logo'

export const metadata: Metadata = {
  title: 'Set up your shop | Koopi',
  description: 'Choose your shop name and storefront address on Koopi.',
  robots: { index: false, follow: false },
}

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams
  const selectedPlan = plan === 'starter' ? 'Starter' : plan === 'growth' ? 'Growth' : plan === 'pro' ? 'Pro' : 'Free'

  return (
    <div className="setup-shell">
      <header className="setup-header">
        <div className="setup-header-inner">
          <Link className="inline-flex" href="/" aria-label="Koopi home"><KoopiLogo /></Link>
          <Link className="setup-site-link" href="/">mykoopi.com <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </header>
      <ShopOnboarding plan={selectedPlan} />
    </div>
  )
}
