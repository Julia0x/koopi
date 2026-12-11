import type { Metadata } from 'next'
import { AccountPreview } from '@/components/account/account-preview'

export const metadata: Metadata = {
  title: 'Log in | Koopi',
  description: 'Sign in to manage your Koopi shop.',
  robots: { index: false, follow: false },
}

export default function LoginPage() {
  return <AccountPreview mode="login" />
}
