'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { KoopiLogo } from './koopi-logo'

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How it works', href: '#how-it-works' },
  { name: 'Pricing', href: '#pricing' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobileMenuOpen])

  const closeMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className="home-header fixed inset-x-0 top-0 z-50" data-scrolled={isScrolled} data-menu-open={isMobileMenuOpen}>
      <nav aria-label="Main navigation" className="home-site-frame home-nav flex items-center justify-between gap-4">
        <a href="#top" aria-label="Koopi home" className="inline-flex shrink-0" onClick={closeMenu}>
          <KoopiLogo />
        </a>
        <div className="home-nav-links hidden items-center gap-6 min-[680px]:flex lg:gap-9">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="home-nav-link inline-flex">{link.name}</a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1.5 min-[680px]:gap-5">
          <Link className="home-nav-link hidden min-[680px]:inline-flex" href="/login">Log in</Link>
          <Link className="home-pill home-nav-cta" href="/signup" onClick={closeMenu}>Try free</Link>
          <button
            ref={menuButton}
            type="button"
            className="home-menu-toggle inline-grid size-11 place-items-center min-[680px]:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isMobileMenuOpen} className="home-mobile-nav min-[680px]:hidden">
        <ul className="home-site-frame">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>{link.name}</a>
            </li>
          ))}
          <li><Link href="/login" onClick={closeMenu}>Log in</Link></li>
        </ul>
      </nav>
    </header>
  )
}
