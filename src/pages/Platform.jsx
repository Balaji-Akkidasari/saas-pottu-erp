import Ecosystem from '../components/Ecosystem.jsx'
import Icon from '../components/Icon.jsx'
import { CallToAction, ModuleCards, PageHero, Preview, SectionHead, Steps } from '../components/Blocks.jsx'
import { MODULES, PLANS, money } from '../lib/pricing.js'

export function Platform() {
  return (
    <main>
      <PageHero
        eyebrow="The Teceze platform" title={['Eight modules.', 'One source of truth.']}
        intro="Run finance, sales, supply, people and reporting on shared data. Start with what you need and add the rest when you’re ready."
        secondary={['See pricing', '#/setup']}
      />
      <section className="wrap">
        <SectionHead eyebrow="Modules" intro="Each one works on its own and gets better with the others.">Everything your <em>business runs on.</em></SectionHead>
        <ModuleCards ids={MODULES.map((m) => m.id)} />
      </section>
      <Ecosystem />
      <CallToAction />
    </main>
  )
}

const listNames = (names) => new Intl.ListFormat('en', { type: 'conjunction' }).format(names)

export function ModulePage({ module }) {
  const tiers = Object.entries(PLANS).filter(([id]) => id !== 'custom').map(([, p]) => p)
  const included = tiers.filter((p) => p.included.includes(module.id)).map((p) => p.name)
  const everywhere = included.length === tiers.length
  return (
    <main>
      <PageHero eyebrow={module.name} title={module.title} intro={module.intro} secondary={['Request demo', `#/demo?topic=${module.id}`]}>
        <Preview {...module.preview} />
      </PageHero>
      <section className="wrap">
        <SectionHead eyebrow="What it does">Built for the work <em>you do every day.</em></SectionHead>
        <div className="cards is-wide">
          {module.features.map(([title, text]) => (
            <article className="card" key={title}>
              <span className="card-icon"><Icon name="d-check" size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="band tinted">
        <div className="wrap">
          <SectionHead eyebrow="How it flows">From start to finish, <em>in four steps.</em></SectionHead>
          <Steps items={module.flow} />
        </div>
      </section>
      <section className="wrap">
        <div className="plan-note">
          <div>
            <h2>{everywhere ? 'Included in every plan' : `Included in ${listNames(included)}`}</h2>
            <p>{everywhere ? 'There’s nothing extra to pay for this module.' : `On other plans, add it for ${money(module.price)}/mo, or less with annual billing.`}</p>
          </div>
          <a href="#/setup" className="pill pill-blue">Compare plans <Icon name="l-arrow" /></a>
        </div>
        <SectionHead eyebrow="Works well with">Better <em>together.</em></SectionHead>
        <ModuleCards ids={module.related} />
      </section>
      <CallToAction topic={module.id} />
    </main>
  )
}
