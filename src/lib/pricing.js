// List prices are per month on monthly billing. Annual billing takes 20% off each
// line and rounds to the dollar, which is how the figures in the design are derived.
export const ANNUAL_FACTOR = 0.8
export const ENTITY_PRICE = 25
export const STORAGE_PRICE_PER_GB = 0.15
export const STORAGE_STEPS = [250, 500, 1000, 2000, 5000]
export const MAX_SEATS = 500

export const PLANS = {
  starter: { name: 'Starter', base: 199, seat: 18, storage: 250, included: ['finance'] },
  growth: { name: 'Growth', base: 449, seat: 28, storage: 500, included: ['finance', 'sales', 'workflow', 'analytics'] },
  enterprise: {
    name: 'Enterprise', base: 990, seat: 42, storage: 1000,
    included: ['finance', 'sales', 'inventory', 'procurement', 'hrms', 'ai', 'workflow', 'analytics'],
  },
  custom: { name: 'Custom', base: 124, seat: 20, storage: 250, included: ['finance'] },
}

export const MODULES = [
  { id: 'finance', group: 'finance', name: 'Finance & Multi-Entity Ledger', desc: 'Automated bank feeds, GST/VAT compliance & rollups', price: 0 },
  { id: 'sales', group: 'people', name: 'Sales & CRM', desc: 'Pipeline tracking, quotes & automated invoicing', price: 79 },
  { id: 'inventory', group: 'finance', name: 'Inventory & Warehouse', desc: 'Multi-warehouse stock, BOMs & batch traceability', price: 95 },
  { id: 'procurement', group: 'finance', name: 'Procurement & Vendor Portal', desc: 'Purchase orders, 3-way matching & approvals', price: 85 },
  { id: 'hrms', group: 'people', name: 'HRMS & Payroll', desc: 'Employee directory, attendance & multi-region payroll', price: 120 },
  { id: 'ai', group: 'ai', name: 'Teceze AI Copilot', desc: 'Anomaly detection, demand forecasting & MRP AI', price: 180 },
  { id: 'workflow', group: 'ai', name: 'Workflow Automation & API', desc: 'Custom approval rules, webhooks & REST APIs', price: 90 },
  { id: 'analytics', group: 'ai', name: 'Analytics & Board Reporting', desc: 'Real-time P&L dashboards & consolidated KPIs', price: 75 },
]

export const DEPLOYMENTS = [
  { id: 'shared', name: 'Standard cloud', price: 0 },
  { id: 'vpc', name: 'Dedicated VPC Isolation', price: 150 },
]

export const formatStorage = (gb) => (gb >= 1000 ? `${gb / 1000} TB` : `${gb} GB`)
export const money = (n) => `$${n.toLocaleString('en-US')}`
export const seatDiscount = (seats) => (seats >= 100 ? 0.15 : seats >= 50 ? 0.1 : 0)
export const rate = (list, annual) => Math.round(annual ? list * ANNUAL_FACTOR : list)

function total({ plan, annual, seats, storage, entities, deployment, addons }) {
  const p = PLANS[plan]
  const r = (n) => rate(n, annual)
  const seatRate = r(p.seat)
  const extraGb = Math.max(0, storage - p.storage)
  const extras = []
  if (plan === 'custom') {
    if (entities > 1) extras.push({ label: `${entities} legal entities`, amount: r((entities - 1) * ENTITY_PRICE) })
    const d = DEPLOYMENTS.find((x) => x.id === deployment)
    if (d.price) extras.push({ label: d.name, amount: r(d.price) })
  }
  for (const m of MODULES) {
    if (addons.includes(m.id) && !p.included.includes(m.id)) extras.push({ label: m.name, amount: r(m.price) })
  }
  const base = r(p.base)
  const seatTotal = Math.round(seatRate * seats * (1 - seatDiscount(seats)))
  const storageTotal = r(extraGb * STORAGE_PRICE_PER_GB)
  const monthly = base + seatTotal + storageTotal + extras.reduce((sum, x) => sum + x.amount, 0)
  return { base, seatRate, seatTotal, extraGb, storageTotal, extras, monthly }
}

export function getQuote(config) {
  const q = total(config)
  const listMonthly = total({ ...config, annual: false }).monthly
  return {
    ...q,
    due: config.annual ? q.monthly * 12 : q.monthly,
    savings: config.annual ? (listMonthly - q.monthly) * 12 : 0,
  }
}
