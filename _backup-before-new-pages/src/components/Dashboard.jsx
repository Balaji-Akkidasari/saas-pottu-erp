import Icon from './Icon.jsx'

const NAV = ['Overview', 'Finance', 'Sales', 'Inventory', 'Procurement', 'HRMS', 'Analytics']
const KPIS = [['Revenue', '₹24.8L', '↑ 12%'], ['Expenses', '₹8.4L', '↓ 8%'], ['Open Offers', '1,284', '↑ 16%'], ['Pending Approvals', '36', '↑ 10%', true]]
const EVENTS = [
  ['d-check', '#e6f7f6', 'Invoice approved', '2 min ago · #INV-4092'],
  ['d-stock', '#fef3c7', 'Stock updated', '5 min ago · Hub-BLR-02'],
  ['d-cart', '#dce8f5', 'New sales order', '8 min ago · ₹3.4L'],
]
// [asset, top, right, bottom, left] in % of the 176px chart, bleed included, from the Figma insets
const CHART = [
  ['c-grid', 17, 3.12, 82.5, 3.13], ['c-grid', 42.19, 3.12, 57.31, 3.13], ['c-grid', 67.39, 3.12, 32.11, 3.13],
  ['c-area', 14.23, 4.69, 19.77, 4.69], ['c-revenue', 13.47, 4.45, 30.6, 4.45], ['c-expenses', 57.94, 4.49, 24.68, 4.49],
]
const DOTS = [['c-dot1', 35.935, 50.505], ['c-dot2', 68.75, 31.355], ['c-dot3', 95.31, 14.225]]

// Product illustration: static by design, so it is exposed to assistive tech as one image.
export default function Dashboard() {
  return (
    <div className="stage" id="demo" role="img" aria-label="Teceze ERP executive overview dashboard with revenue, expenses, offers and approvals">
      <div className="app" aria-hidden="true">
        <div className="app-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="url"><Icon name="d-lock" size={13} />app.tecezeerp.com</span>
          <span className="live">Live Workspace</span>
        </div>
        <div className="app-body">
          <div className="app-side">
            <p>Teceze Group <Icon name="d-updown" /></p>
            {NAV.map((n, i) => (
              <span key={n} className={i ? '' : 'is-active'}><Icon name={`d-${n.toLowerCase()}`} />{n}</span>
            ))}
          </div>
          <div className="app-main">
            <div className="app-title">
              <div><b>Executive Overview</b><small>Consolidated real-time metrics across 14 operating entities</small></div>
              <span><Icon name="d-calendar" size={15} />FY 2026 · Q1–Q2</span>
            </div>
            <div className="kpis">
              {KPIS.map(([label, value, delta, warn]) => (
                <div key={label}><small>{label}</small><b>{value}</b><i className={warn ? 'is-warn' : ''}>{delta}</i></div>
              ))}
            </div>
            <div className="app-lower">
              <div className="chart">
                <div className="chart-head"><b>Business Performance</b><span>Revenue</span><span className="is-teal">Expenses</span></div>
                <div className="chart-plot">
                  {CHART.map(([name, top, right, bottom, left], i) => (
                    <span key={i} style={{ inset: `${top}% ${right}% ${bottom}% ${left}%` }}><Icon name={name} className="fill" /></span>
                  ))}
                  {DOTS.map(([name, x, y]) => (
                    <span key={name} className="dot" style={{ left: `${x}%`, top: `${y}%` }}><Icon name={name} size={10} /></span>
                  ))}
                  <div className="months">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => <span key={m}>{m}</span>)}</div>
                </div>
              </div>
              <div className="events">
                {EVENTS.map(([icon, bg, title, meta]) => (
                  <div key={title}><span style={{ background: bg }}><Icon name={icon} /></span><p><b>{title}</b><small>{meta}</small></p></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
