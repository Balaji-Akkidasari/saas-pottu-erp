import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { RevealText, RollingNumber } from '../components/Motion.jsx'
import {
  DEPLOYMENTS, ENTITY_PRICE, MAX_SEATS, MODULES, PLANS, STORAGE_STEPS, formatStorage, getQuote, money, rate,
} from '../lib/pricing.js'
import '../styles/setup.css'

const TIERS = [
  { id: 'starter', desc: 'Single-entity financial ledger and core operations for lean teams.', features: ['1 legal entity included', 'Finance & General Ledger', 'Standard email & chat support'] },
  { id: 'growth', tag: 'Popular', desc: 'Multi-entity consolidation, CRM, workflow automation, and REST APIs.', features: ['Up to 10 legal entities', 'Finance, CRM, Automation & BI', 'SAML SSO & webhooks'] },
  { id: 'enterprise', desc: 'All 8 ERP modules + embedded AI Copilot, unlimited entities, and 99.98% SLA.', features: ['Unlimited entities & currencies', 'All 8 modules + AI Copilot', 'Dedicated solutions architect'] },
  { id: 'custom', tag: 'Flexible', desc: 'Build your own stack: choose exact entity count, deployment SLA, and à la carte modules.', features: ['Custom legal entity count', 'Pick any modules à la carte', 'Optional Dedicated VPC & SLA'] },
]
const SEAT_PRESETS = [[10, '10 users'], [25, '25 users'], [50, '50 users (10% off seats)'], [100, '100 users (15% off seats)']]
const FILTERS = [['all', 'All'], ['finance', 'Finance & Ops'], ['people', 'CRM & People'], ['ai', 'AI & BI']]
const SECTORS = ['Manufacturing & MRP', 'Retail & Distribution', 'Healthcare', 'Logistics', 'IT & Services']
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

function Stepper({ label, value, min, max, onChange, small, children }) {
  const s = small ? '-sm' : ''
  return (
    <div className={`stepper ${small ? 'is-small' : ''}`} role="group" aria-label={label}>
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name={`u-minus${s}`} size={small ? 14 : 16} /></button>
      {children}
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name={`u-plus${s}`} size={small ? 14 : 16} /></button>
    </div>
  )
}

function Field({ label, icon, wide, children }) {
  return (
    <label className={`field ${wide ? 'is-wide' : ''} ${icon ? 'has-icon' : ''}`}>
      <span>{label}</span>
      <div>{icon && <Icon name={icon} className="field-icon" />}{children}</div>
    </label>
  )
}

export default function Setup() {
  const [annual, setAnnual] = useState(true)
  const [plan, setPlan] = useState('growth')
  const [seats, setSeats] = useState(25)
  const [storage, setStorage] = useState(500)
  const [entities, setEntities] = useState(3)
  const [deployment, setDeployment] = useState('vpc')
  const [addons, setAddons] = useState([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [showPassword, setShowPassword] = useState(false)
  const [checked, setChecked] = useState(false)

  const tier = PLANS[plan]
  const quote = getQuote({ plan, annual, seats, storage, entities, deployment, addons })
  const cycle = annual ? 'Annual' : 'Monthly'
  const isOn = (id) => tier.included.includes(id) || addons.includes(id)
  const activeCount = MODULES.filter((m) => isOn(m.id)).length
  const step = STORAGE_STEPS.indexOf(storage)
  const needle = query.trim().toLowerCase()
  const visible = MODULES.filter((m) => (filter === 'all' || m.group === filter) && `${m.name} ${m.desc}`.toLowerCase().includes(needle))

  const choosePlan = (id) => {
    if (id === plan) return
    setPlan(id)
    // Custom opens on the configuration shown in the design; other tiers start from what they include.
    setStorage(id === 'custom' ? 1000 : PLANS[id].storage)
    setAddons(id === 'custom' ? ['sales', 'inventory', 'ai'] : [])
  }
  const toggle = (id) => setAddons((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  const updateSeats = (n) => setSeats(clamp(Math.round(n) || 1, 1, MAX_SEATS))

  return (
    <main className="setup">
      <section className="setup-hero">
        <div>
          <p className="setup-tag">Self-serve workspace provisioning</p>
          <RevealText as="h1">Configure your <br /><em>Teceze Workspace.</em></RevealText>
          <p>Choose your platform tier, scale team seats, and include only the ERP modules your entities need. Pricing updates live as you configure.</p>
        </div>
        <div className="billing">
          <div role="group" aria-label="Billing cycle">
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Annual <span>Save 20%</span></button>
          </div>
          <p>14-day guided data migration included on all annual plans</p>
        </div>
      </section>

      <div className="setup-grid">
        <div className="setup-flow">
          <section>
            <h2>1. Select your platform tier</h2>
            <p className="hint">Every tier includes automated bank feeds, GST/VAT compliance, and role-based access controls.</p>
            <div className="tiers">
              {TIERS.map((t) => (
                <button type="button" key={t.id} className="tier" aria-pressed={plan === t.id} onClick={() => choosePlan(t.id)}>
                  <span className="tier-name">{PLANS[t.id].name}{t.tag && <i className={`tag-${t.id}`}>{t.tag}</i>}</span>
                  <span className="tier-desc">{t.desc}</span>
                  <span className="tier-price"><b>{money(rate(PLANS[t.id].base, annual))}</b> /mo base</span>
                  <span className="tier-seat">+{money(rate(PLANS[t.id].seat, annual))}/user/mo</span>
                  <span className="tier-features">
                    {t.features.map((f) => <span key={f}><Icon name={t.id === 'custom' ? 'u-tune' : 'u-check'} size={14} />{f}</span>)}
                  </span>
                </button>
              ))}
            </div>
            {plan === 'custom' && (
              <div className="custom-bar">
                <div>
                  <p>Legal entities (+${ENTITY_PRICE}/entity/mo after 1st)</p>
                  <Stepper small label="legal entities" value={entities} min={1} max={50} onChange={setEntities}><output>{entities}</output></Stepper>
                </div>
                <label>
                  <p>Cloud deployment &amp; SLA</p>
                  <select value={deployment} onChange={(e) => setDeployment(e.target.value)}>
                    {DEPLOYMENTS.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.price ? `+$${d.price}/mo` : 'included'})</option>)}
                  </select>
                </label>
              </div>
            )}
          </section>

          <section className="panel usage">
            <div className="usage-row">
              <div>
                <h2>2. How many users need access?</h2>
                <p className="hint">Include finance, operations, procurement, and department leads. Add or remove seats anytime.</p>
              </div>
              <Stepper label="users" value={seats} min={1} max={MAX_SEATS} onChange={updateSeats}>
                <label className="seat-input">
                  <input type="number" min="1" max={MAX_SEATS} value={seats} aria-label="Number of users" onChange={(e) => updateSeats(Number(e.target.value))} />users
                </label>
              </Stepper>
            </div>
            <input type="range" min="1" max="100" value={Math.min(seats, 100)} aria-label="Users" onChange={(e) => updateSeats(Number(e.target.value))} />
            <div className="chips-row">
              {SEAT_PRESETS.map(([n, label]) => <button type="button" className="chip" key={n} aria-pressed={seats === n} onClick={() => setSeats(n)}>{label}</button>)}
            </div>
            <hr />
            <div className="usage-row">
              <div>
                <h3>Cloud storage &amp; document vault</h3>
                <p className="hint is-small">Encrypted storage for invoices, BOMs, payroll records, and audit attachments. <b>{formatStorage(tier.storage)} included in {tier.name}.</b></p>
              </div>
              <Stepper label="storage" value={step} min={0} max={STORAGE_STEPS.length - 1} onChange={(i) => setStorage(STORAGE_STEPS[i])}>
                <output className="storage-value">{formatStorage(storage)}</output>
              </Stepper>
            </div>
            <input
              type="range" min="0" max={STORAGE_STEPS.length - 1} value={step} aria-label="Storage" aria-valuetext={formatStorage(storage)}
              onChange={(e) => setStorage(STORAGE_STEPS[Number(e.target.value)])}
            />
            <div className="chips-row">
              {STORAGE_STEPS.map((gb) => <button type="button" className="chip" key={gb} aria-pressed={storage === gb} onClick={() => setStorage(gb)}>{formatStorage(gb)}</button>)}
              <span className={`storage-note ${quote.extraGb ? 'is-extra' : ''}`}>
                {quote.extraGb ? `+${money(quote.storageTotal)}/mo (${quote.extraGb.toLocaleString('en-US')} GB extra)` : 'Included in tier'}
              </span>
            </div>
          </section>

          <section>
            <div className="modules-head">
              <div>
                <h2>3. Choose ERP features &amp; modules</h2>
                <p className="hint">Core capabilities included in your tier are pre-selected. Search or toggle specialized modules below.</p>
              </div>
              <p className="active-count"><b>{activeCount}</b> modules active</p>
            </div>
            <div className="modules-filter">
              <label className="search">
                <Icon name="u-search" />
                <input type="search" value={query} placeholder="Search features or modules (e.g. payroll, GST, AI, API)..." aria-label="Search features or modules" onChange={(e) => setQuery(e.target.value)} />
              </label>
              <div role="group" aria-label="Filter modules">
                {FILTERS.map(([id, label]) => <button type="button" className="chip chip-dark" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
              </div>
            </div>
            <div className="modules">
              {visible.map((m) => {
                const included = tier.included.includes(m.id)
                const on = isOn(m.id)
                return (
                  <label key={m.id} className={`module ${on ? 'is-on' : ''} ${plan === 'custom' ? 'is-custom' : ''} ${included ? 'is-included' : ''}`}>
                    <span className="module-icon"><Icon name={`u-${m.id}`} /></span>
                    <span className="module-text"><b>{m.name}</b>{m.desc}</span>
                    <span className="module-price">
                      <input type="checkbox" className="sr-only" checked={on} disabled={included} onChange={() => toggle(m.id)} />
                      <Icon name={on ? 'u-checked' : 'u-unchecked'} />
                      {included ? 'Included' : `+${money(rate(m.price, annual))}/mo`}
                    </span>
                  </label>
                )
              })}
              {!visible.length && <p className="hint">No modules match “{query}”. Try another search or filter.</p>}
            </div>
          </section>

          <form id="checkout" onChange={() => setChecked(false)} onSubmit={(e) => { e.preventDefault(); setChecked(true) }}>
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>4. Create your organization account</h2>
                  <p className="hint">We’ll provision your dedicated cloud workspace and admin credentials immediately after checkout.</p>
                </div>
              </div>
              <div className="fields">
                <Field label="Company name"><input name="company" required autoComplete="organization" placeholder="Meridian Precision Mfg" /></Field>
                <Field label="Workspace URL">
                  <input name="workspace" className="is-strong" required pattern="[a-z0-9]([a-z0-9\-]*[a-z0-9])?" title="Lowercase letters, numbers and hyphens" placeholder="meridian-mfg" />
                  <span className="suffix">.tecezeerp.com</span>
                </Field>
                <Field label="Admin full name"><input name="name" required autoComplete="name" placeholder="Ravi Kumar" /></Field>
                <Field label="Work email" icon="u-mail"><input name="email" type="email" required autoComplete="email" placeholder="ravi.kumar@meridianmfg.com" /></Field>
                <Field label="Primary industry"><select name="industry">{SECTORS.map((s) => <option key={s}>{s}</option>)}</select></Field>
                <Field label="Admin password" icon="u-lock">
                  <input name="password" type={showPassword ? 'text' : 'password'} required minLength={10} autoComplete="new-password" placeholder="Minimum 10 characters" />
                  <button type="button" className="reveal" aria-label="Show password" aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}><Icon name="u-eye" /></button>
                </Field>
              </div>
            </section>
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>5. Payment method</h2>
                  <p className="hint">Encrypted checkout. Invoices and GST/VAT receipts are issued automatically.</p>
                </div>
                <span className="tls"><Icon name="u-tls" size={14} />256-bit TLS</span>
              </div>
              <div className="fields">
                <Field label="Card number" icon="u-card" wide><input className="is-strong" required inputMode="numeric" autoComplete="cc-number" maxLength={23} pattern="[0-9 ]{13,23}" title="13 to 19 digits" placeholder="4532 •••• •••• 8842" /></Field>
                <Field label="Expiration date"><input className="is-strong" required inputMode="numeric" autoComplete="cc-exp" pattern="(0[1-9]|1[0-2]) ?/ ?[0-9]{2}" title="MM / YY" placeholder="09 / 28" /></Field>
                <Field label="Security code (CVC)"><input className="is-strong" required inputMode="numeric" autoComplete="cc-csc" maxLength={4} pattern="[0-9]{3,4}" title="3 or 4 digits" placeholder="412" /></Field>
              </div>
            </section>
          </form>
        </div>

        <aside className="summary" aria-label="Order summary">
          <div className="summary-head">
            <div><h2>Order Summary</h2><p>{tier.name} Tier · {cycle} Billing</p></div>
            <span>Live Quote</span>
          </div>
          <dl>
            <div><dt>{tier.name} platform base</dt><dd>{money(quote.base)}/mo</dd></div>
            <div><dt>{seats} user seats × {money(quote.seatRate)}/mo</dt><dd>{money(quote.seatTotal)}/mo</dd></div>
            <div><dt>Cloud storage ({formatStorage(storage)})</dt><dd className={quote.extraGb ? '' : 'is-teal'}>{quote.extraGb ? `+${money(quote.storageTotal)}/mo` : 'Included'}</dd></div>
          </dl>
          <dl className="is-small">
            {quote.extras.length
              ? quote.extras.map((x) => <div key={x.label}><dt>+ {x.label}</dt><dd>{money(x.amount)}/mo</dd></div>)
              : <div><dt>Included tier modules</dt><dd className="is-teal">Included</dd></div>}
          </dl>
          <div className="summary-total" aria-live="polite">
            <p><b>{annual ? 'Monthly equivalent' : 'Monthly total'}</b><strong><RollingNumber value={quote.monthly} format={(n) => `${money(n)}/mo`} /></strong></p>
            <p><small>Billed today ({annual ? '12 months' : '1 month'})</small><small><b>{money(quote.due)}</b></small></p>
            {annual && <p className="savings"><span>Annual savings applied</span><b>{money(quote.savings)}/yr saved</b></p>}
          </div>
          <button type="submit" form="checkout" className="pay"><Icon name="u-paylock" />Create Account &amp; Pay {money(quote.due)}</button>
          <p className="summary-note">Instant workspace activation · Cancel or adjust seats anytime</p>
          <p className="summary-status" role="status">{checked && 'Your details look complete. Payments aren’t connected on this site yet, so nothing was sent or charged.'}</p>
        </aside>
      </div>
    </main>
  )
}
