import { useState } from 'react'
import Icon, { Chevron } from './Icon.jsx'
import { CountUp, RevealText } from './Motion.jsx'
import { HOURS_PER_EMPLOYEE, INDUSTRIES, METRICS, STORIES } from '../lib/content.js'

// Pass `only` to show a single industry without the heading and tabs.
export function Industries({ only }) {
  const [active, setActive] = useState(only ?? INDUSTRIES[0])
  const [prompt, setPrompt] = useState(0)
  const [trace, setTrace] = useState(0)
  const pick = (item) => {
    setActive(item)
    setPrompt(0)
    setTrace(0)
  }
  const node = (n, i) => (
    <li key={n.label} style={{ '--i': i }}>
      <span className={n.green ? 'is-green' : ''}><Icon name={n.icon} size={14} /></span>{n.label}
    </li>
  )
  return (
    <section className="industries tinted" id="industries">
      {only ? (
        <RevealText>See the AI <em>at work.</em></RevealText>
      ) : (
        <>
          <p className="badge"><Icon name="i-badge" size={14} /> Industry AI solutions</p>
          <RevealText>Intelligent ERP tailored to <em>your sector.</em></RevealText>
          <p className="lead">Select an industry below and see how Teceze’s embedded AI connects your workflows.</p>
          <div className="tabs" role="group" aria-label="Industry">
            {INDUSTRIES.map((item) => (
              <button type="button" key={item.id} aria-pressed={active === item} onClick={() => pick(item)}>
                <Icon name={item.icon} className="tab-icon" />{item.name}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="industry-card" aria-live="polite">
        <div className="map">
          <div className="map-head">
            <h3>Interactive AI Value Map</h3>
            <button type="button" onClick={() => setTrace(trace + 1)}><Icon name="i-play" size={12} /> Trace AI Flow</button>
          </div>
          <div className={`map-nodes ${trace ? 'is-tracing' : ''}`} key={`${active.id}-${trace}`}>
            <Icon name="i-lines" width={533} height={160} className="map-lines" />
            <ul>{active.nodes.slice(0, 2).map((n, i) => node(n, i))}</ul>
            <div className="map-core">
              <Icon name={active.id === 'manufacturing' ? 'i-factory-lg' : active.icon} size={28} className="core-icon" />
              <strong>{active.name} AI</strong><small>Teceze ERP</small>
            </div>
            <ul>{active.nodes.slice(2).map((n, i) => node(n, i + 3))}</ul>
          </div>
          <p className="map-note swap" key={active.id}><span><Icon name="i-spark" size={14} /></span>{active.note}</p>
        </div>
        <div className="industry-detail">
          <div className="detail-top">
            <p className="eyebrow is-teal">{active.name} (ERP + AI)</p>
            {active.metric && <span className="metric-pill"><Icon name="i-up" size={12} />{active.metric}</span>}
          </div>
          <h3 className="swap" key={active.title}>{active.title}</h3>
          <p className="swap" key={active.body}>{active.body}</p>
          <div className="copilot">
            <h4><Icon name="i-spark2" /> Ask Teceze AI Copilot</h4>
            <div className="chips">
              {active.prompts.map(([q], i) => (
                <button type="button" key={q} aria-pressed={prompt === i} onClick={() => setPrompt(i)}>{q}</button>
              ))}
            </div>
            <p className="insight swap" key={active.prompts[prompt][0]}><strong>AI Insight:</strong> {active.prompts[prompt][1]}</p>
          </div>
          <div className="detail-actions">
            <a href={`#/demo?topic=${active.id}`} className="pill pill-gradient">Book industry demo <Icon name="i-arrow" /></a>
            {!only && <a href={`#/industries/${active.id}`} className="more">Explore {active.name} <Chevron size={13} /></a>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Metrics() {
  return (
    <div className="metrics">
      {METRICS.map((m) => (
        <article key={m.value} className={m.tone}>
          <span><Icon name={m.icon} size={20} /></span>
          <strong style={{ color: m.color }}><CountUp>{m.value}</CountUp></strong>
          <p>{m.label}</p>
          <Icon name={`m-wave-${m.tone}`} size={96} className="wave" />
        </article>
      ))}
    </div>
  )
}

export function Impact() {
  const [count, setCount] = useState(250)
  return (
    <section className="impact" id="impact">
      <div className="impact-copy">
        <p className="eyebrow">Measurable impact</p>
        <RevealText>Built to pay for <br />itself in <em>quarter one.</em></RevealText>
        <p className="lead">Slide to match your organization headcount and see estimated manual reconciliation hours reclaimed every year.</p>
        <div className="calc">
          <div className="calc-row">
            <label htmlFor="headcount"><span><Icon name="m-people" size={20} /></span>Organization Headcount</label>
            <output htmlFor="headcount">{count} employees</output>
          </div>
          <input
            id="headcount" type="range" min="50" max="500" step="10" value={count}
            onChange={(e) => setCount(Number(e.target.value))} style={{ '--fill': `${((count - 50) / 450) * 100}%` }}
          />
          <div className="calc-row calc-result">
            <p><Icon name="m-clock" size={20} />Estimated hours saved / year</p>
            <output htmlFor="headcount">{Math.round(count * HOURS_PER_EMPLOYEE).toLocaleString('en-US')} hrs</output>
          </div>
        </div>
      </div>
      <Metrics />
    </section>
  )
}

export function Stories() {
  const [story, setStory] = useState(STORIES[0])
  return (
    <section className="stories tinted" id="stories">
      <div className="stories-inner">
        <div>
          <p className="eyebrow">Customer stories</p>
          <RevealText>Trusted by leaders <br />running on <em>Teceze</em>.</RevealText>
          <div className="story-list" role="group" aria-label="Customer">
            {STORIES.map((s) => (
              <button type="button" key={s.id} aria-pressed={story === s} onClick={() => setStory(s)}>
                <span className="story-icon"><Icon name={s.icon} size={20} /></span>
                <span className="story-text"><strong>{s.name}</strong><small>{s.meta}</small></span>
                <span className="story-badge">{s.badge}</span>
                <Chevron size={16} />
              </button>
            ))}
          </div>
        </div>
        <article className="story-card" aria-live="polite">
          <div className="story-top">
            <p className="eyebrow">{story.sector} case study</p>
            {story.live && <span><Icon name="s-live" size={14} />{story.live}</span>}
          </div>
          {story.quote ? (
            <figure className="swap">
              <blockquote>“Teceze replaced four disconnected legacy tools and cut our multi-plant month-end close from <em>12 days to 3.5 days</em> in the first quarter.”</blockquote>
              <figcaption>
                <span className="avatar"><img src="/images/figma/ravi.jpg" alt="" /></span>
                <span><strong>Ravi Kumar</strong><small>Chief Financial Officer, Meridian Precision Mfg</small></span>
              </figcaption>
            </figure>
          ) : (
            <h3 className="swap" key={story.id}>{story.headline[0]} <em>{story.headline[1]}</em> {story.headline[2]}</h3>
          )}
          <dl className="swap" key={story.id}>
            {story.stats.map(([icon, label, value]) => (
              <div key={label}><span><Icon name={icon} /></span><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  )
}

export function People() {
  return (
    <section className="people" id="people">
      <div className="people-copy">
        <p className="eyebrow">People-first implementation</p>
        <RevealText>Software built for the people behind <em>every decision.</em></RevealText>
        <p className="lead">Partner directly with our solutions architects to map your workflows, migrate cleanly from spreadsheets, and empower every team from day one.</p>
        <ul>
          {[['p-migrate', 'Seamless', 'migration'], ['p-expert', 'Expert', 'implementation'], ['p-bolt', 'Faster', 'team adoption']].map(([icon, a, b]) => (
            <li key={icon}><span><Icon name={icon} size={20} /></span><p>{a} <br />{b}</p></li>
          ))}
        </ul>
        <a href="#/demo" className="pill pill-gradient pill-lg">Talk to our team <Icon name="p-arrow" /></a>
      </div>
      <div className="people-photo">
        <Icon name="p-sparkle" size={40} className="sparkle" />
        <div className="photo"><img src="/images/figma/team.jpg" alt="Diverse team collaborating around a laptop in a warm office" /></div>
      </div>
    </section>
  )
}
