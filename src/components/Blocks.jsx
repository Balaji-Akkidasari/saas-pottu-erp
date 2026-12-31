import Icon, { ArrowRight, Chevron } from './Icon.jsx'
import { RevealText } from './Motion.jsx'
import { TRIAL_URL } from '../lib/content.js'
import { findModule } from '../lib/routes.js'

// Opening banner for every page except the homepage and pricing.
export function PageHero({ eyebrow, title, intro, primary = ['Start free trial', TRIAL_URL], secondary = ['Request demo', '#/demo'], children }) {
  return (
    <section className={`sub-hero ${children ? '' : 'is-centered'}`}>
      <div className="sub-hero-copy">
        <p className="eyebrow eyebrow-wide">{eyebrow}</p>
        <RevealText as="h1">{title[0]} <em>{title[1]}</em></RevealText>
        <p className="lead">{intro}</p>
        {primary && (
          <div className="sub-hero-actions">
            <a href={primary[1]} className="btn btn-primary">{primary[0]} <ArrowRight /></a>
            <a href={secondary[1]} className="btn btn-outline"><span>{secondary[0]}</span></a>
          </div>
        )}
      </div>
      {children && <div className="sub-hero-side">{children}</div>}
    </section>
  )
}

// Sample product panel, in the style of the homepage ledger queue.
export function Preview({ title, status, rows }) {
  return (
    <div className="preview">
      <div className="queue-head"><h2>{title}</h2><span>{status}</span></div>
      <ul>
        {rows.map(([name, meta, value, percent]) => (
          <li key={name}>
            <div><strong>{name}</strong><small>{meta}</small></div><b>{value}</b>
            {percent !== undefined && <i className="bar" style={{ '--value': `${percent}%` }} />}
          </li>
        ))}
      </ul>
      <p>Sample data</p>
    </div>
  )
}

export function SectionHead({ eyebrow, children, intro }) {
  return (
    <div className="section-head">
      <p className="eyebrow eyebrow-wide">{eyebrow}</p>
      <RevealText>{children}</RevealText>
      {intro && <p className="lead">{intro}</p>}
    </div>
  )
}

export function ModuleCards({ ids }) {
  return (
    <div className="cards">
      {ids.map(findModule).map((m) => (
        <a href={`#/platform/${m.id}`} className="card" key={m.id}>
          <span className="card-icon"><Icon name={`u-${m.id}`} size={20} /></span>
          <h3>{m.name}</h3>
          <p>{m.desc}</p>
          <span className="more">Learn more <Chevron size={13} /></span>
        </a>
      ))}
    </div>
  )
}

export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map(([title, text], i) => <li key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
    </ol>
  )
}

export function Checks({ items }) {
  return <ul className="checks">{items.map((t) => <li key={t}><Icon name="d-check" />{t}</li>)}</ul>
}

export function CallToAction({ title = 'See Teceze with your own workflows.', topic }) {
  return (
    <section className="cta-wrap">
      <div className="cta">
        <div>
          <RevealText>{title}</RevealText>
          <p>Talk it through with a solutions architect, or start exploring on your own.</p>
        </div>
        <div className="cta-actions">
          <a href={topic ? `#/demo?topic=${topic}` : '#/demo'} className="btn">Request demo <ArrowRight /></a>
          <a href={TRIAL_URL} className="btn btn-ghost">Start free trial</a>
        </div>
      </div>
    </section>
  )
}
