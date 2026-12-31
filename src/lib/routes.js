import { INDUSTRIES, TRIAL_URL } from './content.js'
import { MODULE_PAGES } from './modules.js'
import { MODULES } from './pricing.js'

// "#/platform/finance?topic=x" -> { path: 'platform/finance', section, id, query }. Anything not
// starting with "#/" is the homepage, optionally with a section to scroll to.
export function parseHash(hash) {
  if (!hash.startsWith('#/')) return { path: '', section: '', anchor: hash.slice(1), query: new URLSearchParams() }
  const [path, search = ''] = hash.slice(2).split('?')
  const clean = path.replace(/\/+$/, '')
  const [section, id] = clean.split('/')
  return { path: clean, section, id, query: new URLSearchParams(search) }
}

export const findModule = (id) => {
  const module = MODULES.find((m) => m.id === id)
  return module && { ...module, ...MODULE_PAGES[id] }
}
export const findIndustry = (id) => INDUSTRIES.find((x) => x.id === id)

export const NAV = [
  { label: 'Platform', sections: ['platform'], links: [['Platform overview', '#/platform'], ...MODULES.map((m) => [MODULE_PAGES[m.id].short, `#/platform/${m.id}`])] },
  { label: 'Solutions', sections: ['solutions', 'industries'], links: [['By team', '#/solutions'], ...INDUSTRIES.map((x) => [x.name, `#/industries/${x.id}`])] },
  { label: 'Resources', sections: ['customers', 'roi'], links: [['Customer stories', '#/customers'], ['ROI calculator', '#/roi']] },
  { label: 'Company', sections: ['about', 'demo'], links: [['Our approach', '#/about'], ['Request demo', '#/demo'], ['Start free trial', TRIAL_URL]] },
]

export const FOOTER = [
  ['Platform', [['Finance & Ledger', '#/platform/finance'], ['Inventory & Supply', '#/platform/inventory'], ['Procurement', '#/platform/procurement'], ['HRMS & Payroll', '#/platform/hrms'], ['All modules', '#/platform']]],
  ['Solutions', [['Teams', '#/solutions'], ['Manufacturing', '#/industries/manufacturing'], ['Retail', '#/industries/retail'], ['Healthcare', '#/industries/healthcare'], ['Logistics', '#/industries/logistics'], ['IT & Services', '#/industries/it']]],
  ['Company', [['Our approach', '#/about'], ['Customer Stories', '#/customers'], ['ROI Calculator', '#/roi'], ['Plans & Pricing', '#/setup'], ['Request Demo', '#/demo']]],
]
