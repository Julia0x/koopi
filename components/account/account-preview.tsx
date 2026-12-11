'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { KoopiLogo } from '@/components/landing/koopi-logo'
import { SignupVideo } from './signup-video'

export function AccountPreview({ mode, plan }: { mode: 'login' | 'signup'; plan?: string }) {
  const router = useRouter()
  const [signInNotice, setSignInNotice] = useState('')
  const isLogin = mode === 'login'

  function continueWithEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLogin) {
      setSignInNotice('Email sign-in isn’t connected yet.')
      return
    }
    router.push(plan ? `/onboarding?plan=${encodeURIComponent(plan)}` : '/onboarding')
  }

  return (
    <div className="account-shell">
      <div className="account-main">
        <header className="account-header">
          <Link className="inline-flex" href="/" aria-label="Koopi home"><KoopiLogo /></Link>
        </header>

        <main className="account-content" aria-labelledby="account-heading">
          <div className="account-panel account-enter">
            <div className="account-intro">
              <h1 id="account-heading">{isLogin ? 'Welcome back.' : 'Create your account.'}</h1>
              <p>{isLogin ? 'Use your email address to sign in to Koopi.' : 'Start with your contact details, then set up your shop.'}</p>
            </div>
            <form onSubmit={continueWithEmail}>
              <FieldGroup className="gap-3.5">
                {!isLogin && (
                  <Field className="gap-1.5">
                    <FieldLabel htmlFor="account-name">Full name</FieldLabel>
                    <Input className="account-input" id="account-name" autoComplete="name" placeholder="Your first and last name" maxLength={100} required />
                  </Field>
                )}
                <Field className="gap-1.5">
                  <FieldLabel htmlFor="account-email">Email address</FieldLabel>
                  <Input className="account-input" id="account-email" type="email" autoComplete="email" placeholder="you@example.com" required autoCapitalize="none" spellCheck={false} />
                </Field>
                {!isLogin && (
                  <Field className="gap-1.5">
                    <FieldLabel htmlFor="account-phone">Phone number <span className="font-normal text-muted-foreground">(optional)</span></FieldLabel>
                    <Input className="account-input" id="account-phone" type="tel" autoComplete="tel" placeholder="+94" maxLength={30} />
                  </Field>
                )}
                <Button className="account-button" type="submit">
                  {isLogin ? 'Continue with email' : 'Continue to shop setup'} <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
                {isLogin && (
                  <>
                    <FieldSeparator>or</FieldSeparator>
                    <Button className="account-button" type="button" variant="outline" onClick={() => setSignInNotice('Google sign-in isn’t connected yet.')}>
                      <Image src="/platforms/google.svg" width={17} height={17} alt="" unoptimized /> Continue with Google
                    </Button>
                  </>
                )}
              </FieldGroup>
            </form>
            {signInNotice && <p className="account-notice" role="status">{signInNotice}</p>}
            <p className="account-switch">
              {isLogin ? 'New to Koopi? ' : 'Already have an account? '}
              <Link className="account-text-link" href={isLogin ? '/signup' : '/login'}>{isLogin ? 'Create an account' : 'Log in'}</Link>
            </p>
          </div>
        </main>
      </div>
      <aside className="account-visual" aria-label="About Koopi">
        <SignupVideo />
        <div className="account-visual-copy">
          <p>{isLogin ? 'Back to doing what you do best.' : 'Make it yours.'}</p>
          <span>{isLogin ? 'Your shop and products, all in one place.' : 'Give the things you make a shop of their own.'}</span>
        </div>
      </aside>
    </div>
  )
}
