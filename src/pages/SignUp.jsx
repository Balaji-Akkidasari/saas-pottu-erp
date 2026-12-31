import { useState } from 'react'
import { Checks } from '../components/Blocks.jsx'
import Field from '../components/Field.jsx'
import { ArrowRight } from '../components/Icon.jsx'
import { RevealText } from '../components/Motion.jsx'
import { INDUSTRIES, TRIAL_URL } from '../lib/content.js'
import { MODULE_PAGES } from '../lib/modules.js'

const SIZES = ['1–50', '51–250', '251–1,000', 'More than 1,000']
const POINTS = ['A walkthrough of the modules you care about', 'Time for your questions on migration and integrations', 'Clear next steps, with no obligation']

export default function SignUp({ topic }) {
  const [checked, setChecked] = useState(false)
  const known = topic in MODULE_PAGES || INDUSTRIES.some((x) => x.id === topic)
  return (
    <main>
      <section className="sub-hero signup">
        <div className="sub-hero-copy">
          <p className="eyebrow eyebrow-wide">Request a demo</p>
          <RevealText as="h1">See Teceze <em>on your terms.</em></RevealText>
          <p className="lead">Tell us a little about your business and what you’d like to see. We’ll shape the session around it.</p>
          <Checks items={POINTS} />
          <p className="signup-other">Prefer to explore on your own? <a href={TRIAL_URL}>Start a free trial</a></p>
        </div>
        <form className="signup-form" onChange={() => setChecked(false)} onSubmit={(e) => { e.preventDefault(); setChecked(true) }}>
          <h2>Tell us about you</h2>
          <div className="fields">
            <Field label="Full name"><input name="name" required autoComplete="name" /></Field>
            <Field label="Work email"><input name="email" type="email" required autoComplete="email" /></Field>
            <Field label="Company name"><input name="company" required autoComplete="organization" /></Field>
            <Field label="Company size"><select name="size">{SIZES.map((s) => <option key={s}>{s}</option>)}</select></Field>
            <Field label="I’m interested in" wide>
              <select name="topic" defaultValue={known ? topic : ''}>
                <option value="">The whole platform</option>
                <optgroup label="Modules">{Object.entries(MODULE_PAGES).map(([id, m]) => <option key={id} value={id}>{m.short}</option>)}</optgroup>
                <optgroup label="Industries">{INDUSTRIES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</optgroup>
              </select>
            </Field>
            <Field label="Anything we should know? (optional)" wide><textarea name="message" rows="3" /></Field>
          </div>
          <button type="submit" className="btn btn-primary">Request demo <ArrowRight /></button>
          <p className="signup-status" role="status">{checked && 'Your details look complete. This form isn’t connected yet, so nothing was sent.'}</p>
        </form>
      </section>
    </main>
  )
}
