import { useState } from 'react'
import { CallToAction, PageHero, SectionHead } from '../components/Blocks.jsx'
import { RollingNumber } from '../components/Motion.jsx'
import { Metrics } from '../components/Sections.jsx'
import { HOURS_PER_EMPLOYEE } from '../lib/content.js'
import { PLANS, getQuote, money } from '../lib/pricing.js'

const PLAN_IDS = ['starter', 'growth', 'enterprise']

function Slider({ id, label, value, display, min, max, step, onChange }) {
  return (
    <div className="slider">
      <div className="calc-row"><label htmlFor={id}>{label}</label><output htmlFor={id}>{display}</output></div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))} style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  )
}

export default function Roi() {
  const [headcount, setHeadcount] = useState(250)
  const [users, setUsers] = useState(25)
  const [hourly, setHourly] = useState(20)
  const [plan, setPlan] = useState('growth')

  const hours = Math.round(headcount * HOURS_PER_EMPLOYEE)
  const value = hours * hourly
  const cost = getQuote({ plan, annual: true, seats: users, storage: PLANS[plan].storage, addons: [] }).due
  const net = value - cost
  const months = (cost / value) * 12

  // ERP users can't outnumber employees.
  const changeHeadcount = (n) => {
    setHeadcount(n)
    setUsers((u) => Math.min(u, n))
  }

  return (
    <main>
      <PageHero
        eyebrow="ROI calculator" title={['See what you’d', 'get back.']} primary={null}
        intro="Adjust the numbers to match your organization. The estimate updates as you go."
      />
      <section className="wrap roi">
        <div className="calc">
          <Slider id="roi-headcount" label="Employees" value={headcount} display={`${headcount} employees`} min={50} max={500} step={10} onChange={changeHeadcount} />
          <Slider id="roi-users" label="People using the ERP" value={users} display={`${users} users`} min={5} max={Math.min(200, headcount)} step={5} onChange={setUsers} />
          <Slider id="roi-hourly" label="Average cost of an hour of work" value={hourly} display={`${money(hourly)}/hr`} min={5} max={100} step={1} onChange={setHourly} />
          <div className="roi-plan">
            <p id="roi-plan-label">Plan</p>
            <div className="tabs" role="group" aria-labelledby="roi-plan-label">
              {PLAN_IDS.map((id) => <button type="button" key={id} aria-pressed={plan === id} onClick={() => setPlan(id)}>{PLANS[id].name}</button>)}
            </div>
          </div>
        </div>
        <div className="roi-result">
          <h2>Your estimate</h2>
          <p className="roi-net"><strong><RollingNumber value={net} format={(n) => (n < 0 ? `−${money(-n)}` : money(n))} /></strong>{net < 0 ? 'net cost in the first year' : 'net value in the first year'}</p>
          <dl>
            <div><dt>Hours saved a year</dt><dd>{hours.toLocaleString('en-US')} hrs</dd></div>
            <div><dt>Value of those hours</dt><dd>{money(value)}</dd></div>
            <div><dt>{PLANS[plan].name} plan, billed annually</dt><dd>−{money(cost)}</dd></div>
            <div><dt>Pays for itself in</dt><dd>{months > 12 ? 'Over a year' : months < 1 ? 'Under a month' : `${months.toFixed(1)} months`}</dd></div>
          </dl>
          <a href="#/setup" className="btn">Configure your plan</a>
          <small>Assumes {HOURS_PER_EMPLOYEE} hours saved per employee each year. This is an estimate, not a guarantee, and leaves out setup and training time.</small>
        </div>
      </section>
      <section className="wrap is-tight">
        <SectionHead eyebrow="Measurable impact">Where the <em>time comes back.</em></SectionHead>
        <Metrics />
      </section>
      <CallToAction />
    </main>
  )
}
