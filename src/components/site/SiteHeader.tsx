'use client'

import { useEffect, useRef, useState } from 'react'

const links = [
  ['Work', '#work'],
  ['The studio', '#studio'],
  ['Capabilities', '#capabilities'],
  ['Enquiries', '#contact'],
] as const

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a')
    firstLink?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="DIVINUM home">DIVINUM<span>®</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href], index) => <a href={href} key={href}><span>0{index + 1}</span>{label}</a>)}
      </nav>
      <a className="header-contact" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
      <button
        className="menu-toggle"
        type="button"
        ref={toggleRef}
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        <span>{menuOpen ? 'Close' : 'Menu'}</span><i aria-hidden="true" />
      </button>
      <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen} ref={menuRef}>
        <div className="mobile-nav-inner">
          <span className="mobile-nav-kicker">DIVINUM / INDEX</span>
          {links.map(([label, href], index) => <a href={href} onClick={closeMenu} key={href}><span>0{index + 1}</span>{label}<b aria-hidden="true">↗</b></a>)}
          <span className="mobile-nav-footer">Independent creative studio · London / Worldwide</span>
        </div>
      </nav>
    </header>
  )
}
