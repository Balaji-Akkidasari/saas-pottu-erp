import Icon from './Icon.jsx'
import { RevealText } from './Motion.jsx'

const CORE = [
  ['Finance', 'e-db', '#e6f3ff'], ['Inventory', 'e-cube', '#e9eeff'], ['Sales & CRM', 'e-users', '#dcf7ec'],
  ['HRMS', 'e-person', '#fff0db'], ['Procurement', 'e-cart', '#e7f3ff'],
]
const SHARED = [
  { name: 'Multi-company', icon: 'e-layers', bg: '#4282ff', top: 127.7, h: 47, disc: 36, size: 22, active: true },
  { name: 'Workflow Automation', icon: 'e-bolt', bg: '#eaf3ff', top: 181.7, h: 48, disc: 30, size: 17 },
  { name: 'Analytics & Reporting', icon: 'e-chart', bg: '#eaf4ff', top: 237.7, h: 49, disc: 31, size: 17 },
]

// Connector centre lines from the Figma artwork; light pulses travel along them.
const INBOUND = [116, 167, 218, 268, 329].map((y) => `M505 ${y}C560 ${y} 548 210 600 210`)
const OUTBOUND = [153, 209, 263].map((y) => `M820 210C855 210 844 ${y} 881 ${y}`)
const FINAL = [153, 209, 263].map((y) => `M1110 ${y}C1149 ${y} 1141 207 1179 207`)
const PULSES = [[INBOUND, 0], [OUTBOUND, 1.1], [FINAL, 2]].flatMap(([paths, start]) => paths.map((d, i) => [d, start + i * 0.12]))

function Node({ name, icon, bg, disc = 36, size = 22, active, className = '', style }) {
  return (
    <li className={`eco-node ${active ? 'is-active' : ''} ${className}`} style={style}>
      <span style={{ background: bg, width: disc, height: disc }}><Icon name={icon} size={size} /></span>{name}
    </li>
  )
}

export default function Ecosystem() {
  return (
    <section className="ecosystem" id="ecosystem">
      <RevealText>Everything Works <em>Better Together</em></RevealText>
      <p>A unified ecosystem of powerful modules to run your business seamlessly</p>
      <div className="eco-wrap">
        <div className="eco">
          <div className="eco-lines" aria-hidden="true">
            {Array.from({ length: 11 }, (_, i) => <Icon key={i} name={`e-c${i + 1}`} width={1398} height={344} />)}
            <Icon name="e-junctions" width={1326} height={397} />
            {PULSES.map(([d, delay]) => <i key={d} className="pulse" style={{ offsetPath: `path('${d}')`, animationDelay: `${delay}s` }} />)}
          </div>
          <div className="eco-intro">
            <h3>ERP Ecosystem</h3>
            <p>A connected suite of core modules and shared capabilities across your business.</p>
          </div>
          <h4 className="eco-badge eco-badge-core">Core Modules</h4>
          <ul className="eco-core">
            {CORE.map(([name, icon, bg], i) => <Node key={name} {...{ name, icon, bg }} style={{ '--top': `${81.7 + i * 56}px` }} />)}
          </ul>
          <div className="eco-hub"><Icon name="logo" width={170} height={32} alt="Teceze" /></div>
          <h4 className="eco-badge eco-badge-shared">Shared Capabilities</h4>
          <ul className="eco-shared">
            {SHARED.map(({ top, h, ...n }) => <Node key={n.name} {...n} style={{ '--top': `${top}px`, '--h': `${h}px` }} />)}
            <Node name="Project Management" icon="e-clip" bg="#eaf3ff" className="eco-project" />
          </ul>
        </div>
      </div>
    </section>
  )
}
