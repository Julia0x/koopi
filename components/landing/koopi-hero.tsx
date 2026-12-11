import Image from 'next/image'
import { ArrowDown, ArrowRight, Banknote, Facebook, Instagram, MapPin, PackageCheck } from 'lucide-react'

export function KoopiHero() {
  return (
    <section className="koopi-container" aria-labelledby="hero-heading">
      <div className="koopi-hero">
        <div className="koopi-hero-copy">
          <p className="koopi-kicker koopi-hero-tag koopi-enter"><span /> BUILT FOR SRI LANKA</p>
          <h1 id="hero-heading" className="koopi-enter">From DMs to<br /><span>your own store.</span></h1>
          <p className="koopi-lede koopi-enter">Turn your Instagram or Facebook business into an online shop. Give customers one link to browse, order, and buy.</p>
          <div className="koopi-actions koopi-enter">
            <a href="#demo" className="koopi-button koopi-button--primary">Explore the demo <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#how-it-works" className="koopi-text-link">How it works <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <p className="koopi-hero-note koopi-enter">No coding. No more digging through DMs.</p>
        </div>
        <figure className="koopi-hero-visual koopi-enter">
          <Image src="/koopi-merchant.webp" alt="Sri Lankan small business owner wrapping a ceramic order in her studio" fill preload sizes="(max-width: 800px) 94vw, 630px" className="koopi-hero-photo" />
          <span className="koopi-visual-label"><span /> THE SMALL BUSINESS EDIT</span>
          <div className="koopi-order-toast" aria-label="Example order: LKR 2,450">
            <span className="koopi-order-icon"><PackageCheck size={21} aria-hidden="true" /></span>
            <div><p>New order received</p><span>Sample order · #1042</span></div>
            <strong>LKR 2,450</strong>
          </div>
        </figure>
      </div>
      <div className="koopi-proof">
        <p>Built around how you sell</p>
        <ul>
          <li><Instagram size={19} aria-hidden="true" /> Instagram</li>
          <li><Facebook size={18} aria-hidden="true" /> Facebook</li>
          <li><Banknote size={20} aria-hidden="true" /> LKR pricing</li>
          <li><MapPin size={19} aria-hidden="true" /> Cash on delivery</li>
        </ul>
      </div>
    </section>
  )
}
