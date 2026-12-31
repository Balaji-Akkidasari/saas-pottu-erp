import Icon, { Chevron } from '../components/Icon.jsx'
import { CallToAction, Checks, ModuleCards, PageHero, SectionHead } from '../components/Blocks.jsx'
import { CountUp, RevealText } from '../components/Motion.jsx'
import { Industries } from '../components/Sections.jsx'
import { STORIES } from '../lib/content.js'
import { INDUSTRY_PAGES, TEAMS } from '../lib/modules.js'
import { findModule } from '../lib/routes.js'

export function Solutions() {
  return (
    <main>
      <PageHero
        eyebrow="Solutions by team" title={['One architecture,', 'tailored to every leader.']}
        intro="Whether you’re scaling up, consolidating entities or modernizing your stack, start with the part of Teceze that solves your problem first."
      />
      <section className="wrap teams">
        {TEAMS.map((t) => (
          <article className="team" key={t.id}>
            <div>
              <p className="eyebrow eyebrow-wide">{t.eyebrow}</p>
              <RevealText>{t.title}</RevealText>
              <p className="lead">{t.body}</p>
              <Checks items={t.points} />
            </div>
            <div className="team-panel">
              <p><strong><CountUp>{t.stat[0]}</CountUp></strong>{t.stat[1]}</p>
              <h3>Start with</h3>
              <ul>
                {t.modules.map(findModule).map((m) => (
                  <li key={m.id}><a href={`#/platform/${m.id}`}><span className="card-icon"><Icon name={`u-${m.id}`} size={18} /></span>{m.short}<Chevron size={14} /></a></li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
      <Industries />
      <CallToAction />
    </main>
  )
}

export function IndustryPage({ industry }) {
  const page = INDUSTRY_PAGES[industry.id]
  const words = industry.title.split(' ')
  const last = words.pop()
  const story = STORIES.find((s) => s.id === page.story)
  return (
    <main>
      <PageHero
        eyebrow={`Teceze for ${industry.name}`} title={[words.join(' '), last]} intro={industry.body}
        secondary={['Request demo', `#/demo?topic=${industry.id}`]}
      />
      <section className="wrap">
        <SectionHead eyebrow="Capabilities">What it does for <em>your team.</em></SectionHead>
        <div className="cards is-wide">
          {industry.nodes.map((n, i) => (
            <article className="card" key={n.label}>
              <span className="card-icon"><Icon name={n.icon} size={20} /></span>
              <h3>{n.label}</h3>
              <p>{page.details[i]}</p>
            </article>
          ))}
        </div>
      </section>
      <Industries only={industry} />
      <section className="wrap">
        <SectionHead eyebrow="Where to start">Recommended <em>modules.</em></SectionHead>
        <ModuleCards ids={page.modules} />
        {story && (
          <div className="plan-note">
            <div><h2>{story.name}</h2><p>{story.meta}</p></div>
            <span className="metric-pill">{story.badge}</span>
            <a href="#/customers" className="pill pill-blue">Read customer stories <Icon name="l-arrow" /></a>
          </div>
        )}
      </section>
      <CallToAction topic={industry.id} />
    </main>
  )
}
