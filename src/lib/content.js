// Where every "Start free trial" link goes.
export const TRIAL_URL = 'https://saas.pottu.ai/'

// Manufacturing is the copy from the design. The other sectors are placeholder copy
// (no invented statistics) to be reviewed before launch.
export const INDUSTRIES = [
  {
    id: 'manufacturing', name: 'Manufacturing', icon: 'i-factory', metric: '31% Scrap',
    title: 'Autonomous Production & MRP Intelligence',
    body: 'Connect BOMs, shop-floor scheduling and supplier procurement with an AI copilot that prevents bottlenecks before they impact output.',
    note: 'Predicts raw-material demand to avoid excess, align production order velocity and supplier lead times.',
    nodes: [
      { label: 'Demand Forecasting', icon: 'i-trend' }, { label: 'Smart Shop Floor', icon: 'i-calendar' },
      { label: 'Predictive Maintenance', icon: 'i-gear', green: true }, { label: 'Automated QC', icon: 'i-layers' },
    ],
    prompts: [
      ['Forecast Q3 material demand', '2 supplier POs flagged for early reorder to prevent a 4% output risk this month.'],
      ['Optimize MRP capacity', 'Shift planned orders away from overloaded work centers before releasing the next MRP run.'],
    ],
  },
  {
    id: 'retail', name: 'Retail', icon: 'i-retail',
    title: 'Omnichannel Stock & Demand Intelligence',
    body: 'Connect stores, online orders and replenishment with an AI copilot that keeps the right stock in the right place.',
    note: 'Balances stock across stores and channels before shelves run empty or overstock builds up.',
    nodes: [
      { label: 'Demand Forecasting', icon: 'i-trend' }, { label: 'Promotion Planning', icon: 'i-calendar' },
      { label: 'Smart Replenishment', icon: 'i-gear', green: true }, { label: 'Channel Sync', icon: 'i-layers' },
    ],
    prompts: [
      ['Find slow-moving stock', 'Slow movers are grouped by store, with transfer suggestions ready for review.'],
      ['Plan replenishment', 'Reorder points are updated from recent sell-through and supplier lead times.'],
    ],
  },
  {
    id: 'healthcare', name: 'Healthcare', icon: 'i-health',
    title: 'Connected Supply & Finance for Care Teams',
    body: 'Connect procurement, inventory and finance with an AI copilot that keeps critical supplies available and auditable.',
    note: 'Tracks batches and expiry dates so critical supplies are reordered before they run short.',
    nodes: [
      { label: 'Supply Forecasting', icon: 'i-trend' }, { label: 'Expiry Tracking', icon: 'i-calendar' },
      { label: 'Equipment Maintenance', icon: 'i-gear', green: true }, { label: 'Audit Trails', icon: 'i-layers' },
    ],
    prompts: [
      ['Check expiring batches', 'Batches close to expiry are listed by location, with redistribution options.'],
      ['Review supplier spend', 'Spend is grouped by supplier and department, with contract variances highlighted.'],
    ],
  },
  {
    id: 'logistics', name: 'Logistics', icon: 'i-logistics',
    title: 'Predictive Fleet & Fulfilment Intelligence',
    body: 'Connect orders, hubs and billing with an AI copilot that spots delays early and keeps every handover on time.',
    note: 'Compares hub load with delivery commitments and flags routes at risk of slipping.',
    nodes: [
      { label: 'Volume Forecasting', icon: 'i-trend' }, { label: 'Dispatch Planning', icon: 'i-calendar' },
      { label: 'Fleet Maintenance', icon: 'i-gear', green: true }, { label: 'Hub Visibility', icon: 'i-layers' },
    ],
    prompts: [
      ['Show at-risk deliveries', 'Deliveries at risk are ranked by commitment date, with alternative hubs suggested.'],
      ['Reconcile freight bills', 'Freight invoices are matched to completed trips, and mismatches are queued for review.'],
    ],
  },
  {
    id: 'it', name: 'IT & Services', icon: 'i-it',
    title: 'Project, Resource & Revenue Intelligence',
    body: 'Connect projects, people and billing with an AI copilot that protects margins from proposal to final invoice.',
    note: 'Matches team capacity with upcoming work so projects are staffed before deadlines tighten.',
    nodes: [
      { label: 'Capacity Forecasting', icon: 'i-trend' }, { label: 'Project Scheduling', icon: 'i-calendar' },
      { label: 'Automated Billing', icon: 'i-gear', green: true }, { label: 'Margin Tracking', icon: 'i-layers' },
    ],
    prompts: [
      ['Check project margins', 'Projects drifting from budget are listed with the cost lines behind the change.'],
      ['Plan team capacity', 'Upcoming work is matched to available skills, with gaps highlighted by week.'],
    ],
  },
]

export const METRICS = [
  { value: '42%', label: 'Faster order-to-cash cycle', icon: 'm-bolt', tone: 'blue', color: '#235591' },
  { value: '3.5d', label: 'Average month-end close', icon: 'm-calendar', tone: 'teal', color: '#047857' },
  { value: '99.98%', label: 'Enterprise cloud uptime SLA', icon: 'm-shield', tone: 'blue', color: '#235591' },
  { value: '140+', label: 'Pre-built banking & API links', icon: 'm-layers', tone: 'teal', color: '#0f172a' },
]

// The design only includes a quote for Meridian; the others restate figures from their list cards.
export const STORIES = [
  {
    id: 'meridian', name: 'Meridian Precision Mfg', meta: 'Manufacturing • 2,500+ employees • 4 plants', badge: '+62% Cycle Time',
    icon: 's-factory', sector: 'Manufacturing', live: 'Live in 5 weeks', quote: true,
    stats: [['s-calendar', 'Month-end close', '12d → 3.5d'], ['s-stack', 'Financial accuracy', '98.2%'], ['s-clock', 'Manual effort saved', '640 hrs/mo']],
  },
  {
    id: 'vayou', name: 'Vayou Distribution (Retail)', meta: 'Retail & FMCG • 85 stores • 1,200+ SKUs', badge: '+42% Stock Turn',
    icon: 's-box', sector: 'Retail', headline: ['Vayou Distribution runs 85 stores on Teceze, with', '42% higher stock turn', 'across its range.'],
    stats: [['s-calendar', 'Stores', '85'], ['s-stack', 'Stock turn', '+42%'], ['s-clock', 'SKUs managed', '1,200+']],
  },
  {
    id: 'apex', name: 'Apex Global Logistics', meta: 'Logistics • 12 regional hubs • 3 nations', badge: '+31% Timeliness',
    icon: 's-truck', sector: 'Logistics', headline: ['Apex Global Logistics connects 12 regional hubs on Teceze, with', '31% better timeliness', 'across 3 nations.'],
    stats: [['s-calendar', 'Regional hubs', '12'], ['s-stack', 'Timeliness', '+31%'], ['s-clock', 'Nations', '3']],
  },
]

export const HOURS_PER_EMPLOYEE = 19.2 // hours saved a year: 4,800 at 250 employees, from the design
