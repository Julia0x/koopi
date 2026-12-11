'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { KoopiLogo } from '@/components/landing/koopi-logo'
import { ShopOnboarding } from './shop-onboarding'

type AccountStep = 'email' | 'password' | 'create' | 'google' | 'login-preview' | 'onboarding'
const sampleEmail = 'seller@example.com'

export function AccountPreview({ mode, plan }: { mode: 'login' | 'signup'; plan?: string }) {
  const [step, setStep] = useState<AccountStep>('email')
  const [email, setEmail] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)
  const isLogin = mode === 'login'

  useEffect(() => {
    if (previousStep.current !== step) heading.current?.focus()
    previousStep.current = step
  }, [step])

  function continueWithEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep(isLogin && email.trim().toLowerCase() === sampleEmail ? 'password' : 'create')
  }

  function previewPasswordScreen(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail('')
    setStep(step === 'password' ? 'login-preview' : 'onboarding')
  }

  return (
    <div className="account-shell">
      <div className="account-main">
        <header className="account-header">
          <Link className="inline-flex" href="/" aria-label="Koopi home"><KoopiLogo /></Link>
          <span className="account-preview-label" title="No information is sent or saved">UI preview</span>
        </header>

        <main className="account-content" aria-labelledby="account-heading">
          {step === 'onboarding' ? (
            <ShopOnboarding plan={plan ?? 'Free'} />
          ) : (
            <div className="account-panel">
              {step !== 'email' && step !== 'login-preview' && (
                <button className="account-back" type="button" onClick={() => setStep('email')}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
              )}
              {step === 'email' && (
                <>
                  <div className="account-intro">
                    {plan && <p className="account-eyebrow font-mono">{plan} plan</p>}
                    <h1 id="account-heading" ref={heading} tabIndex={-1}>{isLogin ? 'Welcome back.' : 'Start your shop.'}</h1>
                    <p>{isLogin ? 'Enter an email address to preview the next step.' : 'Create a sample account and see how shop setup works.'}</p>
                  </div>
                  <form onSubmit={continueWithEmail} autoComplete="off">
                    <FieldGroup className="gap-3.5">
                      <Field className="gap-2">
                        <FieldLabel htmlFor="account-email">Email address</FieldLabel>
                        <Input className="account-input" id="account-email" type="email" value={email} placeholder="you@example.com" onChange={(event) => setEmail(event.target.value)} required autoCapitalize="none" spellCheck={false} />
                      </Field>
                      <Button className="account-button" type="submit">Continue <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                      <FieldSeparator>or</FieldSeparator>
                      <Button className="account-button" type="button" variant="outline" onClick={() => setStep('google')}>
                        <Image src="/platforms/google.svg" width={17} height={17} alt="" unoptimized /> Continue with Google
                      </Button>
                    </FieldGroup>
                  </form>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {isLogin ? <>Use <button className="account-text-link" type="button" onClick={() => setEmail(sampleEmail)}>{sampleEmail}</button> to preview a returning seller.</> : 'Use a sample email. Nothing you enter here is sent or saved.'}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {isLogin ? 'New to Koopi? ' : 'Already have an account? '}
                    <Link className="account-text-link" href={isLogin ? '/signup' : '/login'}>{isLogin ? 'Try free' : 'Log in'}</Link>
                  </p>
                </>
              )}
              {(step === 'password' || step === 'create') && (
                <>
                  <div className="account-intro">
                    <h1 id="account-heading" ref={heading} tabIndex={-1}>{step === 'password' ? 'Enter your password.' : 'Create your account.'}</h1>
                    <p className="wrap-anywhere">{email}</p>
                  </div>
                  <form key={step} onSubmit={previewPasswordScreen} autoComplete="off">
                    <FieldGroup className="gap-4">
                      <Field className="gap-2">
                        <FieldLabel htmlFor="sample-password">Sample password</FieldLabel>
                        <Input className="account-input" id="sample-password" type="password" placeholder="At least 8 characters" minLength={8} required autoComplete="new-password" aria-describedby="sample-password-note" />
                        <p id="sample-password-note" className="text-sm text-muted-foreground">Use a made-up password. This preview does not verify or save it.</p>
                      </Field>
                      <Button className="account-button" type="submit">{step === 'password' ? 'Preview sign-in' : 'Continue to shop setup'} <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                    </FieldGroup>
                  </form>
                </>
              )}
              {step === 'google' && (
                <>
                  <Image src="/platforms/google.svg" width={29} height={29} alt="" unoptimized />
                  <div className="account-intro">
                    <h1 id="account-heading" ref={heading} tabIndex={-1}>Google sign-in preview.</h1>
                    <p>This preview won&apos;t open Google or connect to an account. You can still try the shop setup screens.</p>
                  </div>
                  <Button className="account-button" type="button" onClick={() => { setEmail(''); setStep('onboarding') }}>Preview shop setup <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                </>
              )}
              {step === 'login-preview' && (
                <>
                  <div className="account-finish-icon"><Check size={22} aria-hidden="true" /></div>
                  <div className="account-intro">
                    <h1 id="account-heading" ref={heading} tabIndex={-1}>Sign-in preview complete.</h1>
                    <p>No account was signed in. You can explore shop setup or head back to Koopi.</p>
                  </div>
                  <Button className="account-button" onClick={() => setStep('onboarding')}>Preview shop setup <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                  <Link className="account-text-link self-start text-sm" href="/">Back to Koopi</Link>
                </>
              )}
            </div>
          )}
        </main>
        <footer className="account-footer">Made for small shops in Sri Lanka.</footer>
      </div>
      <aside className="account-visual" aria-label="About Koopi">
        <Image src="/koopi-merchant.webp" alt="" fill sizes="(min-width: 1280px) 47vw, 42vw" priority />
        <div className="account-visual-copy">
          <span className="account-visual-label font-mono"><Link2 size={15} aria-hidden="true" /> The Koopi storefront</span>
          <p>Small shop.<br />Big plans.</p>
          <span>One link for everything you make and sell.</span>
        </div>
      </aside>
    </div>
  )
}
