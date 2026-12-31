import { CallToAction, PageHero, SectionHead, Steps } from '../components/Blocks.jsx'
import Icon, { ArrowRight, Chevron } from '../components/Icon.jsx'
import { Metrics, People, Stories } from '../components/Sections.jsx'
import { INDUSTRIES } from '../lib/content.js'

export function Customers() {
  return (
    <main>
      <PageHero
        eyebrow="Customers" title={['Real operations,', 'running on Teceze.']}
        intro="See how manufacturing, retail and logistics teams closed faster, turned stock quicker and delivered on time more often."
        primary={['Request demo', '#/demo']} secondary={['Estimate your ROI', '#/roi']}
      />
      <Stories />
      <section className="wrap">
        <SectionHead eyebrow="Measured results">What changes <em>after go-live.</em></SectionHead>
        <Metrics />
      </section>
      <section className="wrap is-tight">
        <SectionHead eyebrow="Your sector">Find the one <em>closest to yours.</em></SectionHead>
        <div className="sectors">
          {INDUSTRIES.map((x) => <a href={`#/industries/${x.id}`} key={x.id}><Icon name={x.icon} className="sector-icon" />{x.name}<Chevron size={14} /></a>)}
        </div>
      </section>
      <CallToAction />
    </main>
  )
}

const APPROACH = [
  ['Map', 'We walk through how your teams work today.'],
  ['Migrate', 'We move your data cleanly from spreadsheets and old tools.'],
  ['Train', 'Each team learns with its own data and tasks.'],
  ['Improve', 'You add modules and automations as you grow.'],
]
const PRINCIPLES = [
  ['m-people', 'People before process', 'Software should fit how your teams work, so we start by listening.'],
  ['m-layers', 'One shared record', 'Every module uses the same data, so nobody has to reconcile two versions.'],
  ['m-shield', 'Control by design', 'Approvals, access and audit trails are part of the platform from the start.'],
]

export function About() {
  return (
    <main>
      <PageHero
        eyebrow="Our approach" title={['Digital innovation', 'with people at the center.']}
        intro="Teceze brings finance, supply, people and AI into one platform for modern, resilient organizations, and stays with you through the change."
        primary={['Talk to our team', '#/demo']} secondary={['Explore the platform', '#/platform']}
      />
      <section className="wrap">
        <SectionHead eyebrow="What we believe">Three ideas behind <em>every decision.</em></SectionHead>
        <div className="cards">
          {PRINCIPLES.map(([icon, title, text]) => (
            <article className="card" key={title}><span className="card-icon"><Icon name={icon} size={20} /></span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
      <section className="band tinted">
        <div className="wrap">
          <SectionHead eyebrow="How we work with you">From first call <em>to everyday use.</em></SectionHead>
          <Steps items={APPROACH} />
        </div>
      </section>
      <People />
      <CallToAction />
    </main>
  )
}

export function NotFound() {
  return (
    <main>
      <section className="sub-hero is-centered">
        <div className="sub-hero-copy">
          <p className="eyebrow eyebrow-wide">Page not found</p>
          <h1>We couldn’t find <em>that page.</em></h1>
          <p className="lead">The link may be old or mistyped. Try the homepage or browse the platform.</p>
          <div className="sub-hero-actions">
            <a href="#top" className="btn btn-primary">Go to homepage <ArrowRight /></a>
            <a href="#/platform" className="btn btn-outline"><span>Browse the platform</span></a>
          </div>
        </div>
      </section>
    </main>
  )
}
