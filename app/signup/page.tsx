import type { Metadata } from 'next'
import { AccountPreview } from '@/components/account/account-preview'

export const metadata: Metadata = {
  title: 'Create your account | Koopi',
  description: 'Get started with your Koopi account and set up your online shop.',
  robots: { index: false, follow: false },
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ plan?: string | string[] }> }) {
  const { plan } = await searchParams
  const selectedPlan = plan === 'starter' || plan === 'growth' || plan === 'pro' ? plan : undefined
  return <AccountPreview mode="signup" plan={selectedPlan} />
}
