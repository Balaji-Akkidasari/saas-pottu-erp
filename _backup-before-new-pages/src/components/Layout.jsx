import { useEffect, useRef, useState } from 'react'
import Icon, { ArrowRight, Chevron } from './Icon.jsx'

const NAV = [
  { label: 'Platform', links: [['ERP ecosystem', '#ecosystem'], ['Finance & Ledger', '#ledger'], ['Plans & pricing', '#/setup']] },
  { label: 'Solutions', links: [['For your team', '#team'], ['Industry AI', '#industries']] },
  { label: 'Resources', links: [['ROI Benchmarks', '#impact'], ['Customer stories', '#stories']] },
  { label: 'Company', links: [['Our approach', '#people'], ['Request demo', '#/setup']] },
]

export function Header({ page }) {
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
        <a href="#top" className="nav-home" aria-current={page === 'home' ? 'page' : undefined} onClick={done}>Home</a>
        {NAV.map(({ label, links }) => (
          <div className={`nav-item ${menu === label ? 'is-open' : ''}`} key={label}>
            <button type="button" aria-expanded={menu === label} onClick={() => setMenu(menu === label ? null : label)}>
              {label} <Chevron dir="down" size={12} />
            </button>
            <ul className="nav-menu">
              {links.map(([text, href]) => (
                <li key={text}><a href={href} onClick={done}>{text}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <a href="#/setup" className="nav-home" aria-current={page === 'setup' ? 'page' : undefined} onClick={done}>Pricing</a>
      </nav>
      <a href="#/setup" className="btn btn-primary header-cta">Request demo <ArrowRight /></a>
    </header>
  )
}

const FOOTER = [
  ['Platform', [['Finance & Ledger', '#ledger'], ['Inventory & Supply', '#ecosystem'], ['Procurement', '#ecosystem'], ['HRMS & Payroll', '#ecosystem']]],
  ['Solutions', [['Mid-Market', '#team'], ['Enterprise Finance', '#team'], ['Industry AI', '#industries']]],
  ['Company', [['Plans & Pricing', '#/setup'], ['ROI Benchmarks', '#impact'], ['Request Demo', '#/setup']]],
]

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
