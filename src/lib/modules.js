// Content for the module pages. Names, one-line descriptions and prices come from pricing.js.
// The preview rows are sample data and are labelled that way on the page.
export const MODULE_PAGES = {
  finance: {
    short: 'Finance & Ledger',
    title: ['Close the books', 'without the spreadsheets.'],
    intro: 'Post, match and consolidate across every entity in one general ledger, with GST/VAT handled as transactions happen.',
    preview: { title: 'Live Ledger Queue', status: 'Synced', rows: [['Q2 Intercompany Settlement', 'JRN-8821 · Auto-reconciled', '+₹14.2L'], ['Vendor Payout Batch #19', 'AP-3041 · Approved by CFO', '₹4.6L'], ['GST Input Credit Match', 'TAX-991 · Verified', '₹1.8L']] },
    features: [
      ['Automated bank feeds', 'Bring in statements automatically and match them to invoices in one click.'],
      ['Multi-entity consolidation', 'Roll up subsidiaries with intercompany eliminations and multi-currency conversion.'],
      ['GST/VAT compliance', 'Calculate tax on every posting and keep input credits ready to review.'],
      ['Cash-flow forecasting', 'See live cash positions and model scenarios before you commit spend.'],
    ],
    flow: [['Capture', 'Bank feeds, bills and invoices arrive in one queue.'], ['Match', 'Transactions are paired with their documents.'], ['Approve', 'Exceptions go to the right person to sign off.'], ['Report', 'Statements update across every entity.']],
    related: ['procurement', 'analytics', 'sales'],
  },
  sales: {
    short: 'Sales & CRM',
    title: ['From first call', 'to paid invoice.'],
    intro: 'Track every deal, send quotes and raise invoices from the same record, so sales and finance always see the same numbers.',
    preview: { title: 'Sales Pipeline', status: 'This quarter', rows: [['Qualified', '18 open deals', '₹42L', 90], ['Proposal sent', '11 open deals', '₹27L', 60], ['Negotiation', '6 open deals', '₹16L', 36]] },
    features: [
      ['Pipeline tracking', 'See each deal’s stage, value and next step in one view.'],
      ['Quotes', 'Build quotes from live prices and stock, then share them for approval.'],
      ['Automated invoicing', 'Turn an accepted quote into an order and invoice without retyping it.'],
      ['Customer history', 'Keep orders, payments and conversations together on one record.'],
    ],
    flow: [['Qualify', 'Capture the enquiry and assign an owner.'], ['Quote', 'Price it from the live catalogue.'], ['Order', 'Stock is reserved once the customer accepts.'], ['Invoice', 'Billing posts straight to the ledger.']],
    related: ['inventory', 'finance', 'workflow'],
  },
  inventory: {
    short: 'Inventory & Warehouse',
    title: ['Know what you have,', 'and where it is.'],
    intro: 'Manage stock across every warehouse with bills of materials, batch traceability and reorder points in one place.',
    preview: { title: 'Stock by Warehouse', status: 'Live', rows: [['Hub-BLR-02', '1,840 of 2,300 units', '80%', 80], ['Hub-MAA-01', '1,120 of 2,000 units', '56%', 56], ['Hub-HYD-04', '310 of 1,500 units · Reorder', '21%', 21]] },
    features: [
      ['Multi-warehouse stock', 'View and transfer stock between sites with every movement recorded.'],
      ['Bills of materials', 'Define assemblies and see which components each order will use.'],
      ['Batch traceability', 'Follow a batch from supplier receipt to customer delivery.'],
      ['Reorder points', 'Get alerted before an item runs short, with a purchase order ready to review.'],
    ],
    flow: [['Receive', 'Check goods in against the purchase order.'], ['Store', 'Record the bin, batch and expiry date.'], ['Pick', 'Allocate stock to orders and assemblies.'], ['Replenish', 'Low items raise a reorder for approval.']],
    related: ['procurement', 'sales', 'ai'],
  },
  procurement: {
    short: 'Procurement',
    title: ['Control spend', 'before it happens.'],
    intro: 'Raise purchase orders, route approvals and check every bill against what was ordered and received.',
    preview: { title: 'Purchase Approvals', status: '3 waiting', rows: [['Steel coil, 12 tonnes', 'PO-2207 · Finance review', '₹9.1L'], ['Packaging film', 'PO-2211 · 3-way match passed', '₹1.4L'], ['Forklift service', 'PO-2214 · Manager review', '₹0.6L']] },
    features: [
      ['Purchase orders', 'Create orders from requests, reorder alerts or supplier contracts.'],
      ['3-way matching', 'Compare the order, receipt and bill, and hold anything that doesn’t agree.'],
      ['Vendor portal', 'Let suppliers confirm orders, share documents and check payment status.'],
      ['Approval rules', 'Route spend by amount, department or entity.'],
    ],
    flow: [['Request', 'A team asks for what it needs.'], ['Approve', 'Rules send it to the right manager.'], ['Order', 'The supplier confirms in the portal.'], ['Match', 'The bill is checked, then paid.']],
    related: ['inventory', 'finance', 'workflow'],
  },
  hrms: {
    short: 'HRMS & Payroll',
    title: ['Every employee,', 'paid correctly.'],
    intro: 'Bring the employee directory, attendance and multi-region payroll together, with costs posted to the ledger.',
    preview: { title: 'Payroll Run', status: 'In progress', rows: [['Attendance locked', '248 of 248 employees', '100%', 100], ['Payslips reviewed', '186 of 248 employees', '75%', 75], ['Payments approved', '99 of 248 employees', '40%', 40]] },
    features: [
      ['Employee directory', 'Keep roles, documents and reporting lines in one secure record.'],
      ['Attendance & leave', 'Track time and leave requests, and feed them directly into payroll.'],
      ['Multi-region payroll', 'Run payroll for teams in different regions from one place.'],
      ['Ledger posting', 'Send salary costs to the right entity and department automatically.'],
    ],
    flow: [['Onboard', 'Create the employee record once.'], ['Track', 'Attendance and leave build up daily.'], ['Run', 'Review exceptions, then approve payroll.'], ['Post', 'Costs reach finance the same day.']],
    related: ['finance', 'workflow', 'analytics'],
  },
  ai: {
    short: 'AI Copilot',
    title: ['Spot the problem', 'before it costs you.'],
    intro: 'An embedded copilot that watches your ERP data, flags anomalies and suggests the next step for your team to approve.',
    preview: { title: 'Copilot Insights', status: 'Watching', rows: [['Duplicate supplier bill', 'AP-3052 matches AP-3047', 'Review'], ['Demand rising for SKU-1180', 'Reorder earlier than planned', 'Plan'], ['Work center overloaded', 'Shift 2 orders to Line B', 'Move']] },
    features: [
      ['Anomaly detection', 'Get alerts when a payment, price or stock level looks out of pattern.'],
      ['Demand forecasting', 'Estimate what you’ll need from sales history and open orders.'],
      ['MRP intelligence', 'Find capacity bottlenecks before a production run is released.'],
      ['Plain-language questions', 'Ask about your data in everyday words and see where the answer came from.'],
    ],
    flow: [['Watch', 'Copilot reads activity across your modules.'], ['Flag', 'Unusual patterns appear as insights.'], ['Suggest', 'Each insight comes with a next step.'], ['Decide', 'Your team approves or dismisses it.']],
    related: ['analytics', 'inventory', 'finance'],
  },
  workflow: {
    short: 'Automation & API',
    title: ['Connect everything.', 'Automate the rest.'],
    intro: 'Set your own approval rules and connect the tools you already use through webhooks and REST APIs.',
    preview: { title: 'Automation Runs', status: 'Running', rows: [['Invoice over ₹5L', 'Send to CFO for approval', 'Active'], ['Order shipped', 'Webhook to storefront', 'Active'], ['New employee added', 'Create access request', 'Active']] },
    features: [
      ['Approval rules', 'Build multi-step approvals by amount, role, entity or department.'],
      ['REST APIs', 'Read and write ERP records from your own applications.'],
      ['Webhooks', 'Notify other systems the moment something changes.'],
      ['Secure access', 'Use SAML SSO and role-based controls to decide who can do what.'],
    ],
    flow: [['Trigger', 'Something happens in a module.'], ['Check', 'Your rules decide what comes next.'], ['Act', 'Tasks, approvals or webhooks are sent.'], ['Log', 'Every step is kept for audit.']],
    related: ['finance', 'procurement', 'hrms'],
  },
  analytics: {
    short: 'Analytics & Reporting',
    title: ['Board-ready numbers,', 'any day of the month.'],
    intro: 'See live P&L dashboards and consolidated KPIs built from the same data your teams work in.',
    preview: { title: 'Performance vs Plan', status: 'Live', rows: [['Revenue', '₹24.8L of ₹28L plan', '89%', 89], ['Operating cost', '₹8.4L of ₹10L budget', '84%', 84], ['Collections', '₹17.5L of ₹25L due', '70%', 70]] },
    features: [
      ['Real-time P&L', 'Watch revenue, cost and margin update as transactions post.'],
      ['Consolidated KPIs', 'Compare entities, regions and departments side by side.'],
      ['Drill-down', 'Go from a headline figure to the transactions behind it.'],
      ['Board packs', 'Prepare recurring reports from live figures instead of exports.'],
    ],
    flow: [['Collect', 'Every module writes to one data layer.'], ['Define', 'Agree each KPI once.'], ['Explore', 'Filter by entity, period or team.'], ['Share', 'Send the same figures to everyone.']],
    related: ['finance', 'ai', 'sales'],
  },
}

export const TEAMS = [
  {
    id: 'mid-market', eyebrow: 'Growing mid-market', title: 'Go live in weeks, not quarters.', stat: ['6 wks', 'median deployment'],
    body: 'Replace fragmented accounting, inventory and CRM tools with one system that scales as order volume grows.',
    points: ['One place for finance, stock and customers', 'Guided data migration on annual plans', 'Add modules and seats when you need them'],
    modules: ['finance', 'sales', 'inventory'],
  },
  {
    id: 'finance', eyebrow: 'Enterprise finance & ops', title: 'Real-time multi-entity control.', stat: ['14+ entities', 'in one consolidated view'],
    body: 'Standardize approvals, intercompany eliminations and cash-flow visibility across every subsidiary.',
    points: ['Consolidated reporting without spreadsheets', 'Approval rules by entity and amount', 'Audit-ready records for every posting'],
    modules: ['finance', 'procurement', 'analytics'],
  },
  {
    id: 'it', eyebrow: 'IT & transformation', title: 'API-first. Zero legacy lock-in.', stat: ['99.98% SLA', 'on enterprise cloud'],
    body: 'Connect your existing tools with REST APIs and webhooks, and keep access under control from day one.',
    points: ['SAML SSO and role-based access', 'REST APIs and webhooks', 'Optional dedicated VPC deployment'],
    modules: ['workflow', 'ai', 'hrms'],
  },
]

// Which modules each industry page recommends, and what its four AI capabilities do.
export const INDUSTRY_PAGES = {
  manufacturing: { modules: ['inventory', 'procurement', 'ai'], story: 'meridian', details: ['Estimate material needs from orders and past usage.', 'Sequence jobs around real capacity and due dates.', 'Plan servicing before a machine stops the line.', 'Record inspections and trace issues to a batch.'] },
  retail: { modules: ['inventory', 'sales', 'analytics'], story: 'vayou', details: ['Estimate demand by store, channel and season.', 'Line up stock and pricing before a promotion starts.', 'Refill shelves from recent sell-through.', 'Keep store and online stock in agreement.'] },
  healthcare: { modules: ['procurement', 'inventory', 'finance'], details: ['Estimate usage of critical supplies by location.', 'See which batches expire soon and move them in time.', 'Schedule servicing for essential equipment.', 'Keep a full record of who approved what.'] },
  logistics: { modules: ['workflow', 'finance', 'analytics'], story: 'apex', details: ['Anticipate busy lanes and hubs.', 'Match loads, vehicles and delivery windows.', 'Service vehicles before they cause delays.', 'See what is at every hub right now.'] },
  it: { modules: ['hrms', 'finance', 'analytics'], details: ['Compare upcoming work with available people.', 'Plan milestones and spot clashes early.', 'Bill from approved time and milestones.', 'Watch project margin while work is under way.'] },
}
