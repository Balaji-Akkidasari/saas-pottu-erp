import { useRef } from 'react'
import Icon, { ArrowRight, Chevron } from '../components/Icon.jsx'
import Dashboard from '../components/Dashboard.jsx'
import Ecosystem from '../components/Ecosystem.jsx'
import { CountUp, RevealText } from '../components/Motion.jsx'
import { useParallax } from '../lib/motion.js'
import { Impact, Industries, People, Stories } from '../components/Sections.jsx'
import { TRIAL_URL } from '../lib/content.js'
import '../styles/home.css'

const TILES = [
  ['calendar', 231, 75], ['analytics', 907, 75], ['reporting', 79, 231], ['inventory', 213, 223], ['people', 960, 262],
]

function Hero() {
  const ref = useRef(null)
  useParallax(ref)
  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true" />
      <div className="orbit" aria-hidden="true">
        <div className="orbit-lines">
          <Icon name="orbit-inner" size={1007} className="orbit-inner" />
          <Icon name="orbit-outer" size={1195} className="orbit-outer" />
        </div>
        <div className="orbit-mask" />
        {TILES.map(([name, left, top], i) => (
          <span className="tile" key={name} style={{ left, top, '--i': i, '--depth': `${8 + (i % 3) * 7}px` }}><Icon name={`tile-${name}`} size={36} /></span>
        ))}
      </div>
      <div className="hero-copy">
        <p className="hero-eyebrow">Enterprise resource planning</p>
        <RevealText as="h1">Your Entire Business. <br />One <em>Intelligent</em> Platform.</RevealText>
        <p className="hero-sub">Connect your technological transformation helping you become operational faster, effective, resilient and more relevant</p>
        <div className="hero-actions">
          <a href={TRIAL_URL} className="btn btn-primary">Start free trial <ArrowRight /></a>
          <a href="#demo" className="btn btn-outline"><span>View demo</span></a>
        </div>
      </div>
      <Dashboard />
    </section>
  )
}

const LEDGER = [
  ['Q2 Intercompany Settlement', 'JRN-8821 · Auto-reconciled', '+₹14.2L'],
  ['Vendor Payout Batch #19', 'AP-3041 · Approved by CFO', '₹4.6L'],
  ['GST Input Credit Match', 'TAX-991 · 100% Verified', '₹1.8L'],
]

function Ledger() {
  return (
    <section className="ledger tinted" id="ledger">
      <div className="ledger-card">
        <div className="ledger-copy">
          <p className="eyebrow eyebrow-wide">Core financial ledger</p>
          <RevealText>Automated Accounting &amp; <br />Multi-Entity Consolidation</RevealText>
          <p className="lead">Eliminate spreadsheet reconciliation with real-time general ledger postings, automated GST/VAT compliance, and instant multi-currency rollups.</p>
          <ul className="checks">
            {['Automated bank feeds and one-click invoice matching', 'Intercompany eliminations and audit-ready financial statements', 'Live cash-flow forecasting with scenario modeling'].map((t) => (
              <li key={t}><Icon name="d-check" />{t}</li>
            ))}
          </ul>
          <div className="ledger-cta">
            <a href="#/demo?topic=finance" className="pill pill-blue">Book module demo <Icon name="l-arrow" /></a>
            <p><strong><CountUp>3.2x</CountUp></strong> faster month-end close</p>
          </div>
        </div>
        <div className="queue">
          <div className="queue-head"><h3>Live Ledger Queue</h3><span>Synced</span></div>
          <ul>
            {LEDGER.map(([name, meta, amount]) => (
              <li key={name}><div><strong>{name}</strong><small>{meta}</small></div><b>{amount}</b></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function MoreLink({ to = '#/demo', children }) {
  return <a href={to} className="more">{children} <Chevron size={13} /></a>
}

function Bento() {
  return (
    <section className="bento" id="team">
      <p className="eyebrow eyebrow-wide">Built for your team</p>
      <RevealText>One architecture Tailored to every leader.</RevealText>
      <div className="bento-row bento-row-1">
        <article className="bento-card bento-lg">
          <p className="eyebrow eyebrow-wide is-teal">Growing mid-market</p>
          <h3>Go live in weeks, not quarters.</h3>
          <p>Replace fragmented accounting, inventory, and CRM tools with one unified system that scales cleanly as order volume doubles.</p>
          <footer><span><strong><CountUp>6 wks</CountUp></strong> median deployment</span><MoreLink>Book mid-market demo</MoreLink></footer>
        </article>
        <article className="bento-card">
          <p className="eyebrow eyebrow-wide">Enterprise finance &amp; ops</p>
          <h3>Real-time multi-entity control.</h3>
          <p>Standardize approval hierarchies, intercompany eliminations, and live cash-flow visibility across every subsidiary.</p>
          <footer><strong className="is-teal"><CountUp>14+ entities</CountUp></strong><MoreLink to="#/demo?topic=finance">Finance demo</MoreLink></footer>
        </article>
      </div>
      <div className="bento-row bento-row-2">
        <article className="bento-card">
          <p className="eyebrow eyebrow-wide">IT &amp; transformation</p>
          <h3>API-first. Zero legacy lock-in.</h3>
          <p>Connect effortlessly with webhooks, REST APIs, SAML SSO, and role-based access controls.</p>
          <footer><strong><CountUp>99.98% SLA</CountUp></strong><MoreLink to="#/platform/workflow">Architecture</MoreLink></footer>
        </article>
        <article className="bento-card bento-ai">
          <p className="eyebrow eyebrow-wide">Teceze AI intelligence</p>
          <h3>An embedded copilot that spots bottlenecks before they hit your P&amp;L.</h3>
          <dl>
            {[['65%', 'Less manual admin'], ['140+', 'Bank & API links'], ['24/7', 'Anomaly alerts']].map(([v, l]) => (
              <div key={l}><dt>{l}</dt><dd>{v.includes('/') ? v : <CountUp>{v}</CountUp>}</dd></div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Ecosystem />
      <Ledger />
      <Bento />
      <Industries />
      <Impact />
      <Stories />
      <People />
    </main>
  )
}
