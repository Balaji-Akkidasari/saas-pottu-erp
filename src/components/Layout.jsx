import { useEffect, useRef, useState } from 'react'
import Icon, { ArrowRight, Chevron } from './Icon.jsx'
import { FOOTER, NAV } from '../lib/routes.js'

export function Header({ section, hash }) {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) {
        setMenu(null)
        setOpen(false)
      }
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [])

  const done = () => {
    setMenu(null)
    setOpen(false)
  }

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`} ref={ref}>
      <a href="#top" aria-label="Teceze home" className="header-logo">
        <Icon name="logo" width={149} height={28} />
      </a>
      <button
        type="button" className="nav-toggle" aria-label="Menu" aria-expanded={open} aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        <span /><span /><span />
      </button>
      <nav id="site-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Primary">
        <a href="#top" className="nav-home" aria-current={!section ? 'page' : undefined} onClick={done}>Home</a>
        {NAV.map(({ label, sections, links }) => (
          <div className={`nav-item ${menu === label ? 'is-open' : ''}`} key={label}>
            <button type="button" className={sections.includes(section) ? 'is-current' : ''} aria-expanded={menu === label} onClick={() => setMenu(menu === label ? null : label)}>
              {label} <Chevron dir="down" size={12} />
            </button>
            <ul className="nav-menu">
              {links.map(([text, href]) => (
                <li key={text}><a href={href} aria-current={hash.split('?')[0] === href ? 'page' : undefined} onClick={done}>{text}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <a href="#/setup" className="nav-home" aria-current={section === 'setup' ? 'page' : undefined} onClick={done}>Pricing</a>
      </nav>
      <a href="#/demo" className="btn btn-primary header-cta">Request demo <ArrowRight /></a>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Icon name="logo-white" width={149} height={28} alt="Teceze" />
          <p>Digital Innovation &amp; Excellence. Unified enterprise resource planning for modern, resilient organizations.</p>
        </div>
        {FOOTER.map(([title, links]) => (
          <div className="footer-col" key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([text, href]) => <li key={text}><a href={href}>{text}</a></li>)}
              {title === 'Company' && <li>© 2026 Teceze</li>}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
