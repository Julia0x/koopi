'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const channels = [
  { value: 'instagram', label: 'Instagram', mark: 'instagram' },
  { value: 'facebook', label: 'Facebook', mark: 'facebook' },
  { value: 'whatsapp', label: 'WhatsApp', mark: 'whatsapp' },
  { value: 'new', label: 'I haven’t started selling yet', mark: null },
] as const

type OnboardingStep = 'name' | 'channels' | 'finished'

export function ShopOnboarding({ plan }: { plan: string }) {
  const [step, setStep] = useState<OnboardingStep>('name')
  const [name, setName] = useState('')
  const [channel, setChannel] = useState('')
  const [nameError, setNameError] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const channelLabel = channels.find((item) => item.value === channel)?.label
  const handle = name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'my-shop'

  useEffect(() => { heading.current?.focus() }, [step])

  function continueWithName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim().length < 2) {
      setNameError(true)
      nameInput.current?.focus()
      return
    }
    setName(name.trim())
    setStep('channels')
  }

  return (
    <div className="account-panel">
      {step !== 'finished' && (
        <div className="account-progress">
          <span>Shop setup · Step {step === 'name' ? 1 : 2} of 2</span>
          <div className="account-progress-bars" aria-hidden="true"><span data-active="true" /><span data-active={step === 'channels'} /></div>
        </div>
      )}
      {step === 'name' && (
        <>
          <div className="account-intro">
            <h1 id="account-heading" ref={heading} tabIndex={-1}>Name your shop.</h1>
            <p>Pick the name customers will see on your storefront.</p>
          </div>
          <form onSubmit={continueWithName}>
            <FieldGroup className="gap-4">
              <Field className="gap-2" data-invalid={nameError}>
                <FieldLabel htmlFor="shop-name">Shop name</FieldLabel>
                <Input ref={nameInput} className="account-input" id="shop-name" placeholder="e.g. Island Studio" value={name} onChange={(event) => { setName(event.target.value); setNameError(false) }} maxLength={60} required aria-invalid={nameError} aria-describedby={nameError ? 'shop-name-error' : undefined} />
                {nameError && <FieldError id="shop-name-error">Enter a shop name with at least two characters.</FieldError>}
              </Field>
              <Button className="account-button" type="submit">Continue <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
            </FieldGroup>
          </form>
        </>
      )}
      {step === 'channels' && (
        <>
          <div className="account-intro">
            <h1 id="account-heading" ref={heading} tabIndex={-1}>Where do you sell?</h1>
            <p>Choose the main place customers find your shop today.</p>
          </div>
          <FieldSet className="gap-2">
            <FieldLegend className="sr-only" id="sales-channel-label">Main sales channel</FieldLegend>
            <RadioGroup value={channel} onValueChange={setChannel} aria-labelledby="sales-channel-label" className="gap-2">
              {channels.map((item) => (
                <Field className="account-choice" orientation="horizontal" key={item.value}>
                  <RadioGroupItem id={`channel-${item.value}`} value={item.value} />
                  <FieldLabel className="cursor-pointer items-center" htmlFor={`channel-${item.value}`}>
                    {item.mark ? <Image src={`/platforms/${item.mark}.svg`} width={16} height={16} alt="" unoptimized /> : <Store size={16} aria-hidden="true" />}
                    {item.label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>
          <Button className="account-button" type="button" disabled={!channel} onClick={() => setStep('finished')}>Finish setup preview <ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
          <button className="account-back" type="button" onClick={() => setStep('name')}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
        </>
      )}
      {step === 'finished' && (
        <>
          <div className="account-finish-icon"><Check size={22} aria-hidden="true" /></div>
          <div className="account-intro">
            <h1 id="account-heading" ref={heading} tabIndex={-1}>Shop preview ready.</h1>
            <p>Here&apos;s what you set up. No shop was published and nothing was saved.</p>
          </div>
          <dl className="account-review">
            <div><dt>Shop</dt><dd>{name}</dd></div>
            <div><dt>Sample address</dt><dd>{handle}.koopi.example</dd></div>
            <div><dt>Plan</dt><dd>{plan}</dd></div>
            <div><dt>Sales channel</dt><dd>{channelLabel}</dd></div>
          </dl>
          <Button asChild className="account-button"><Link href="/">Back to Koopi <ArrowRight data-icon="inline-end" aria-hidden="true" /></Link></Button>
          <button className="account-back" type="button" onClick={() => setStep('name')}><ArrowLeft size={16} aria-hidden="true" /> Edit shop details</button>
        </>
      )}
    </div>
  )
}
