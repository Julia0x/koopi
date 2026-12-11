import type { Metadata } from 'next'
import { AccountPreview } from '@/components/account/account-preview'

export const metadata: Metadata = {
  title: 'Try free | Koopi',
  description: 'Preview creating a Koopi account and setting up a shop.',
  robots: { index: false, follow: false },
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams
  const selectedPlan = plan === 'starter' ? 'Starter' : plan === 'growth' ? 'Growth' : plan === 'pro' ? 'Pro' : 'Free'
  return <AccountPreview key={selectedPlan} mode="signup" plan={selectedPlan} />
}
