'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleCheck, Globe2, Plus, ShoppingBag } from 'lucide-react'

const products = [
  { id: 'ceramic', name: 'Moss glaze mug', price: 2450 },
  { id: 'linen', name: 'Woven napkin set', price: 1800 },
  { id: 'candle', name: 'Clay candle', price: 2950 },
]

const delivery = 300
const priceFormat = new Intl.NumberFormat('en-LK')
const formatPrice = (price: number) => `LKR ${priceFormat.format(price)}`

type Stage = 'shop' | 'checkout' | 'done'

export function KoopiDemo() {
  const [stage, setStage] = useState<Stage>('shop')
  const [selection, setSelection] = useState<string | null>(null)
  const changeFocus = useRef(false)
  const product = products.find(({ id }) => id === selection)

  function goTo(next: Stage) {
    changeFocus.current = true
    setStage(next)
  }

  function focusHeading(node: HTMLHeadingElement | null) {
    if (node && changeFocus.current) {
      node.focus({ preventScroll: true })
      const { top, bottom } = node.getBoundingClientRect()
      if (top < 90 || bottom > window.innerHeight) node.scrollIntoView({ block: 'center' })
      changeFocus.current = false
    }
  }

  return (
    <section id="demo" className="koopi-demo relative overflow-hidden py-24 lg:py-32" aria-labelledby="demo-heading">
      <div className="home-section-content mx-auto grid max-w-[1400px] items-start gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <div>
          <p className="mb-6 font-mono text-sm text-muted-foreground">For shoppers</p>
          <h2 id="demo-heading" className="mb-8 font-display text-4xl tracking-tight lg:text-6xl">See what your<br /><span className="text-muted-foreground">shop could be.</span></h2>
          <p className="mb-8 max-w-md text-xl leading-relaxed text-muted-foreground">Meet Island Studio, a sample shop for handmade home goods. Pick a product and try checkout the way your customers would.</p>
          <p className="koopi-demo-note text-sm text-muted-foreground"><CircleCheck size={17} aria-hidden="true" /> No real orders or payments</p>
        </div>
        <div className="koopi-demo-window" data-stage={stage}>
          <div className="koopi-window-bar">
            <span className="koopi-window-dots" aria-hidden="true"><i /><i /><i /></span>
            <span><Globe2 size={13} aria-hidden="true" /> island-studio.koopi.lk</span>
            <span className="koopi-window-tag">Demo</span>
          </div>
          {stage === 'shop' && (
            <div className="koopi-shop koopi-panel-in" key="shop">
              <div className="koopi-shop-heading">
                <div><p>HANDMADE IN SRI LANKA</p><h3 ref={focusHeading} tabIndex={-1}>Island Studio</h3></div>
                <span className="koopi-shop-cart"><ShoppingBag size={19} aria-hidden="true" /><span aria-label={product ? '1 item in bag' : '0 items in bag'}>{product ? 1 : 0}</span></span>
              </div>
              <div className="koopi-shop-products">
                {products.map((item) => (
                  <article key={item.id} className="koopi-product">
                    <div className="koopi-product-photo"><Image src={`/koopi-${item.id}.webp`} fill sizes="(max-width: 480px) 28vw, 210px" alt={item.name} /></div>
                    <div className="koopi-product-details">
                      <div><h4>{item.name}</h4><p>{formatPrice(item.price)}</p></div>
                      <button type="button" className="koopi-add" aria-label={`Select ${item.name.toLowerCase()}`} aria-pressed={selection === item.id} onClick={() => setSelection(item.id)}>
                        {selection === item.id ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <div className="koopi-shop-bottom">
                <p role="status">{product ? `${product.name} is in your bag.` : 'Pick a product to try checkout.'}</p>
                <button type="button" className="koopi-demo-button" disabled={!product} onClick={() => goTo('checkout')}>Checkout <ArrowRight size={15} aria-hidden="true" /></button>
              </div>
            </div>
          )}
          {stage === 'checkout' && product && (
            <div className="koopi-shop koopi-checkout koopi-panel-in" key="checkout">
              <button type="button" className="koopi-back" onClick={() => goTo('shop')}><ArrowLeft size={16} aria-hidden="true" /> Back to shop</button>
              <h3 ref={focusHeading} tabIndex={-1}>Sample checkout</h3>
              <dl className="koopi-receipt">
                <div><dt>{product.name} × 1</dt><dd>{formatPrice(product.price)}</dd></div>
                <div><dt>Delivery</dt><dd>{formatPrice(delivery)}</dd></div>
                <div><dt>Total</dt><dd>{formatPrice(product.price + delivery)}</dd></div>
              </dl>
              <div className="koopi-checkout-method"><span className="koopi-radio-mark" /> Cash on delivery <span>Demo</span></div>
              <button type="button" className="koopi-demo-button" onClick={() => goTo('done')}>Place sample order <ArrowRight size={15} aria-hidden="true" /></button>
            </div>
          )}
          {stage === 'done' && (
            <div className="koopi-shop koopi-demo-done koopi-panel-in" key="done">
              <span className="koopi-feature-icon"><CircleCheck size={28} aria-hidden="true" /></span>
              <h3 ref={focusHeading} tabIndex={-1}>Sample order placed</h3>
              <p>Here’s what a customer would see after ordering. Nothing was charged or sent.</p>
              <button type="button" className="koopi-demo-button" onClick={() => { setSelection(null); goTo('shop') }}>Try another product <ArrowRight size={15} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
