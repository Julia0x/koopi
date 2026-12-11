'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Globe2, ShoppingBag, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const storefrontDomain = '.mykoopi.store'
const steps = ['Shop details', 'Sales channel', 'Review'] as const
const channels = [
  { value: 'instagram', label: 'Instagram', mark: 'instagram' },
  { value: 'facebook', label: 'Facebook', mark: 'facebook' },
  { value: 'whatsapp', label: 'WhatsApp', mark: 'whatsapp' },
  { value: 'other', label: 'Somewhere else', mark: null },
  { value: 'new', label: 'I haven’t started selling yet', mark: null },
] as const

const slugPattern = '[a-z0-9]+(-[a-z0-9]+)*'

function slugify(name: string) {
  return name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '')
}

function SetupProgress({ step }: { step: number }) {
  return (
    <nav aria-label="Shop setup progress">
      <ol className="setup-progress">
        {steps.map((label, index) => (
          <li key={label} data-step={index < step ? 'done' : index === step ? 'active' : 'upcoming'} aria-current={index === step ? 'step' : undefined}>
            <span className="setup-step-number" aria-hidden="true">{index < step ? <Check size={15} /> : index + 1}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function StorefrontPreview({ name, slug }: { name: string; slug: string }) {
  return (
    <aside className="setup-preview" aria-labelledby="storefront-preview-heading">
      <div className="setup-preview-heading">
        <Globe2 size={19} aria-hidden="true" />
        <h2 id="storefront-preview-heading">Storefront preview</h2>
      </div>
      <div className="setup-browser">
        <div className="setup-browser-address"><Globe2 size={15} aria-hidden="true" className="shrink-0" /><span><strong>{slug || 'your-shop'}</strong>{storefrontDomain}</span></div>
        <div className="setup-browser-content">
          <div className="setup-bag"><ShoppingBag size={25} strokeWidth={1.5} aria-hidden="true" /></div>
          <p>{name.trim() || 'Your shop'}</p>
          <span>Online storefront</span>
        </div>
      </div>
      <p className="setup-preview-caption">This is the address you&apos;ll share with customers once your shop is live.</p>
    </aside>
  )
}

export function ShopOnboarding({ plan }: { plan: string }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [customSlug, setCustomSlug] = useState<string | null>(null)
  const [channel, setChannel] = useState('')
  const [nameError, setNameError] = useState(false)
  const [slugError, setSlugError] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const slugInput = useRef<HTMLInputElement>(null)
  const previousStep = useRef(step)
  const slug = customSlug ?? slugify(name)
  const validSlug = new RegExp(`^${slugPattern}$`).test(slug)
  const channelLabel = channels.find((item) => item.value === channel)?.label

  useEffect(() => {
    if (previousStep.current !== step) heading.current?.focus()
    previousStep.current = step
  }, [step])

  function continueWithName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim().length < 2) {
      setNameError(true)
      nameInput.current?.focus()
      return
    }
    if (!validSlug) {
      setSlugError(true)
      slugInput.current?.focus()
      return
    }
    setName(name.trim())
    setStep(1)
  }

  return (
    <main className="setup-main" aria-labelledby="setup-heading">
      <div className="setup-workspace">
        <SetupProgress step={step} />
        <div className="setup-layout">
          <section key={step} className="setup-form account-enter" aria-labelledby="setup-heading">
            {step === 0 ? (
              <>
                <div className="account-intro">
                  <h1 id="setup-heading" ref={heading} tabIndex={-1}>Make it your shop.</h1>
                  <p>Choose the name customers will see and the link they&apos;ll use to find you.</p>
                </div>
                <form onSubmit={continueWithName} noValidate>
                  <FieldGroup className="gap-4">
                    <Field className="gap-1.5" data-invalid={nameError}>
                      <FieldLabel htmlFor="shop-name">Shop name</FieldLabel>
                      <Input ref={nameInput} className="account-input" id="shop-name" placeholder="Enter your shop name" value={name} onChange={(event) => { setName(event.target.value); setNameError(false); if (customSlug === null) setSlugError(false) }} maxLength={60} required aria-invalid={nameError || undefined} aria-describedby={nameError ? 'shop-name-error' : undefined} />
                      {nameError && <FieldError id="shop-name-error">Enter a shop name with at least two characters.</FieldError>}
                    </Field>
                    <Field className="gap-1.5" data-invalid={slugError}>
                      <FieldLabel htmlFor="shop-slug">Storefront address</FieldLabel>
                      <div className="setup-slug">
                        <Input ref={slugInput} id="shop-slug" value={slug} placeholder="your-shop" onChange={(event) => { setCustomSlug(event.target.value.toLowerCase()); setSlugError(false) }} maxLength={40} autoComplete="off" autoCapitalize="none" spellCheck={false} required pattern={slugPattern} aria-invalid={slugError || undefined} aria-describedby={slugError ? 'shop-slug-error' : 'shop-slug-help'} />
                        <span aria-hidden="true">{storefrontDomain}</span>
                      </div>
                      {slugError ? <FieldError id="shop-slug-error">Use letters, numbers and single hyphens.</FieldError> : <FieldDescription id="shop-slug-help">Your public link ends in {storefrontDomain.slice(1)}.</FieldDescription>}
                    </Field>
                    <Button className="account-button" type="submit">Continue <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                  </FieldGroup>
                </form>
                <Link className="account-back" href={plan === 'Free' ? '/signup' : `/signup?plan=${plan.toLowerCase()}`}><ArrowLeft size={16} aria-hidden="true" /> Back to signup</Link>
              </>
            ) : step === 1 ? (
              <>
                <div className="account-intro">
                  <h1 id="setup-heading" ref={heading} tabIndex={-1}>Where do you sell?</h1>
                  <p>Choose the main place customers find your shop today.</p>
                </div>
                <form onSubmit={(event) => { event.preventDefault(); if (channel) setStep(2) }}>
                  <FieldGroup className="gap-4">
                    <FieldSet className="gap-2">
                      <FieldLegend className="sr-only" id="sales-channel-label">Main sales channel</FieldLegend>
                      <RadioGroup value={channel} onValueChange={setChannel} aria-labelledby="sales-channel-label" className="gap-2" required>
                        {channels.map((item) => (
                          <FieldLabel className="account-choice" htmlFor={`channel-${item.value}`} key={item.value}>
                            {item.mark ? <Image src={`/platforms/${item.mark}.svg`} width={17} height={17} alt="" unoptimized /> : <Store size={17} aria-hidden="true" />}
                            <span className="flex-1">{item.label}</span>
                            <RadioGroupItem id={`channel-${item.value}`} value={item.value} />
                          </FieldLabel>
                        ))}
                      </RadioGroup>
                    </FieldSet>
                    <Button className="account-button" type="submit">Review shop <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
                  </FieldGroup>
                </form>
                <button className="account-back" type="button" onClick={() => setStep(0)}><ArrowLeft size={16} aria-hidden="true" /> Back to shop details</button>
              </>
            ) : (
              <>
                <div className="account-intro">
                  <h1 id="setup-heading" ref={heading} tabIndex={-1}>Review your shop.</h1>
                  <p>Check the details before setting up your storefront.</p>
                </div>
                <dl className="account-review">
                  <div><dt>Shop name</dt><dd>{name}</dd></div>
                  <div><dt>Storefront</dt><dd>{slug}{storefrontDomain}</dd></div>
                  <div><dt>Plan</dt><dd>{plan}</dd></div>
                  <div><dt>Sales channel</dt><dd>{channelLabel}</dd></div>
                </dl>
                <p className="account-notice">Your shop hasn&apos;t been saved or published.</p>
                <Button asChild className="account-button"><Link href="/">Back to Koopi <ArrowRight data-icon="inline-end" aria-hidden="true" /></Link></Button>
                <button className="account-back" type="button" onClick={() => setStep(1)}><ArrowLeft size={16} aria-hidden="true" /> Back to sales channel</button>
              </>
            )}
          </section>
          <StorefrontPreview name={name} slug={validSlug ? slug : ''} />
        </div>
      </div>
    </main>
  )
}
