import { ArrowUpRight, ShoppingBag } from 'lucide-react'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
]

export function KoopiBrand() {
  return (
    <a className="koopi-brand" href="#top" aria-label="Koopi home">
      <span className="koopi-brand-mark"><ShoppingBag size={19} strokeWidth={2.3} aria-hidden="true" /></span>
      <span>koopi<span>.</span></span>
    </a>
  )
}

export function KoopiHeader() {
  return (
    <header className="koopi-header">
      <div className="koopi-container koopi-header-inner">
        <KoopiBrand />
        <nav className="koopi-nav" aria-label="Main navigation">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="koopi-button koopi-button--outline" href="#demo">Explore demo <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </header>
  )
}
