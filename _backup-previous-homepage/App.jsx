import './App.css'

const navLinks = ['Home', 'Platform', 'Solutions', 'Resources', 'Company']

const bentoCards = [
  {
    label: 'GROWING MID-MARKET',
    labelColor: '#07625F',
    title: 'Go live in weeks, not quarters.',
    body: 'Replace fragmented accounting, inventory, and CRM tools with one unified system that scales cleanly as order volume doubles.',
    metric: '6 wks',
    metricLabel: 'median deployment',
    cta: 'Book mid-market demo',
    theme: 'light',
    accentBg: '#F0F5FB',
  },
  {
    label: 'ENTERPRISE FINANCE & OPS',
    labelColor: '#215092',
    title: 'Real-time multi-entity control.',
    body: 'Standardize approval hierarchies, intercompany eliminations, and live cash-flow visibility across every subsidiary.',
    metric: '14+ entities',
    metricLabel: '',
    cta: 'Finance demo',
    theme: 'light',
    accentBg: '#FFFFFF',
  },
  {
    label: 'IT & TRANSFORMATION',
    labelColor: '#215092',
    title: 'API-first. Zero legacy lock-in.',
    body: 'Connect effortlessly with webhooks, REST APIs, SAML SSO, and role-based access controls.',
    metric: '99.98% SLA',
    metricLabel: '',
    cta: 'Architecture',
    theme: 'light',
    accentBg: '#FFFFFF',
  },
]

const metrics = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 7h6m0 0v6m0-6l-8 8-4-4-5 5" stroke="#235591" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    iconBg: '#E8F0FE',
    value: '42%',
    valueColor: '#235591',
    label: 'Faster order-to-cash\ncycle',
    accent: 'blue',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="#047857" strokeWidth="1.8" />
        <path d="M12 8v4l3 2" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    iconBg: '#D1FAE5',
    value: '3.5d',
    valueColor: '#047857',
    label: 'Average month-end\nclose',
    accent: 'teal',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="#235591" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-5" stroke="#235591" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    iconBg: '#E8F0FE',
    value: '99.98%',
    valueColor: '#235591',
    label: 'Enterprise cloud uptime\nSLA',
    accent: 'blue',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 7h8M8 12h8M8 17h5" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="#047857" strokeWidth="1.8" />
      </svg>
    ),
    iconBg: '#D1FAE5',
    value: '140+',
    valueColor: '#0F172A',
    label: 'Pre-built banking & API\nlinks',
    accent: 'teal',
  },
]

const caseStudies = [
  { id: 'meridian', name: 'Meridian Precision Mfg', sub: 'Multi-plant manufacturing', badge: '+62% Cycle Time', active: true, icon: 'factory' },
  { id: 'vayou', name: 'Vayou Distribution (Retail)', sub: 'Omnichannel retail ops', badge: '+42% Stock Turn', active: false, icon: 'box' },
  { id: 'apex', name: 'Apex Global Logistics', sub: 'Freight & 3PL operations', badge: '+31% Timeliness', active: false, icon: 'truck' },
]

function ArrowRight({ color = 'currentColor', size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M5 12h14m-6-5 5 5-5 5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="nav-caret">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CaseIcon({ type, active }) {
  const stroke = active ? '#FFFFFF' : '#235591'
  if (type === 'factory') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 21V9l6 4V9l6 4V4h4v17H3z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7 14h2v2H7zm4 0h2v2h-2z" stroke={stroke} strokeWidth="1.2" />
      </svg>
    )
  }
  if (type === 'truck') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7h10v8H3V7zm10 3h4l2 3v2h-6v-5z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="17" r="2" stroke={stroke} strokeWidth="1.6" />
        <circle cx="17" cy="17" r="2" stroke={stroke} strokeWidth="1.6" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l8 4-8 4-8-4 8-4zm-8 8l8 4 8-4M4 15l8 4 8-4" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  return (
    <div className="page">
      {/* ==================== HEADER / NAV ==================== */}
      <header className="header">
        <div className="nav container">
          <a className="brand" href="#" aria-label="Teceze home">
            <img src="/images/logo-nav.png" alt="Teceze" className="brand-logo" />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a className="nav-link is-active" href="#">Home</a>
            {navLinks.map((label) => (
              <a className="nav-link" href="#" key={label}>
                <span>{label}</span>
                <ChevronDown />
              </a>
            ))}
          </nav>

          <a className="btn btn-primary nav-cta" href="#">
            <span>Request demo</span>
            <ArrowRight color="#FFFFFF" size={15} />
          </a>
        </div>
      </header>

      {/* ==================== HERO ==================== */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-blob hero-blob-left" />
          <span className="hero-blob hero-blob-right" />
        </div>

        <div className="hero-inner container">
          <p className="hero-eyebrow">Enterprise resource planning</p>
          <h1 className="hero-title">
            Your entire business.
            <br />
            One Intelligent platform.
          </h1>
          <p className="hero-sub">
            Connect your technological transformation helping you become operational faster,
            effective, resilient and more relevant
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#">
              <span>Request demo</span>
              <ArrowRight color="#FFFFFF" size={15} />
            </a>
            <a className="btn btn-outline" href="#">
              <span className="btn-outline-text">Explore the Platform</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-frame">
            <img
              src="/images/hero-app.png"
              alt="Teceze ERP platform dashboard"
              className="hero-visual-img"
            />
          </div>
        </div>
      </section>

      {/* ==================== ECOSYSTEM ==================== */}
      <section className="ecosystem section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <h2 className="section-title">Everything works better together</h2>
            <p className="section-sub">
              A unified ecosystem of powerful modules to run your business seamlessly
            </p>
          </div>
          <div className="ecosystem-diagram">
            <img
              src="/images/ecosystem.png"
              alt="ERP ecosystem diagram"
              className="ecosystem-img"
            />
          </div>
        </div>
      </section>

      {/* ==================== MODULE SPOTLIGHT ==================== */}
      <section className="module-spotlight">
        <div className="container module-card">
          <div className="module-copy">
            <p className="eyebrow eyebrow-brand">CORE FINANCIAL LEDGER</p>
            <h2 className="module-title">
              Automated Accounting &amp;
              <br />
              Multi-Entity Consolidation
            </h2>
            <p className="module-desc">
              Eliminate spreadsheet reconciliation with real-time general ledger
              postings, automated GST/VAT compliance, and instant multi-
              currency rollups.
            </p>
            <ul className="module-list">
              <li className="module-list-item">
                <span className="module-check" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#0D9488" strokeWidth="1.6"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>Automated bank feeds and one-click invoice matching</span>
              </li>
              <li className="module-list-item">
                <span className="module-check" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#0D9488" strokeWidth="1.6"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>Intercompany eliminations and audit-ready financial statements</span>
              </li>
              <li className="module-list-item">
                <span className="module-check" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#0D9488" strokeWidth="1.6"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>Live cash-flow forecasting with scenario modeling</span>
              </li>
            </ul>
            <div className="module-actions">
              <a className="btn btn-primary module-demo-btn" href="#">
                <span>Book module demo</span>
                <ArrowRight color="#FFFFFF" size={16} />
              </a>
              <div className="module-stat">
                <span className="module-stat-value">3.2x</span>
                <span className="module-stat-label">faster month-end close</span>
              </div>
            </div>
          </div>

          <div className="module-visual">
            <div className="module-visual-inner">
              <div className="ledger-header">
                <span className="ledger-title">General Ledger &bull; Consolidated</span>
                <span className="ledger-badge">
                  <span className="ledger-badge-dot" aria-hidden="true" />
                  Live sync
                </span>
              </div>
              <div className="ledger-table">
                <div className="ledger-row ledger-row-head">
                  <span>ACCOUNT</span>
                  <span>ENTITY</span>
                  <span className="align-right">BALANCE</span>
                </div>
                <div className="ledger-row">
                  <span className="ledger-account">1000 &mdash; Cash &amp; Equivalents</span>
                  <span className="ledger-entity">Global HQ</span>
                  <span className="ledger-balance align-right positive">$4,280,500.00</span>
                </div>
                <div className="ledger-row">
                  <span className="ledger-account">1200 &mdash; Accounts Receivable</span>
                  <span className="ledger-entity">US Ops</span>
                  <span className="ledger-balance align-right">$842,150.00</span>
                </div>
                <div className="ledger-row">
                  <span className="ledger-account">2000 &mdash; Accounts Payable</span>
                  <span className="ledger-entity">EU GmbH</span>
                  <span className="ledger-balance align-right negative">($315,400.00)</span>
                </div>
                <div className="ledger-row">
                  <span className="ledger-account">4000 &mdash; Revenue</span>
                  <span className="ledger-entity">Consolidated</span>
                  <span className="ledger-balance align-right positive">$1,204,000.00</span>
                </div>
                <div className="ledger-row ledger-row-total">
                  <span className="ledger-account">Net Position</span>
                  <span className="ledger-entity">All entities</span>
                  <span className="ledger-balance align-right positive">$6,011,250.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BENTO SECTION ==================== */}
      <section className="bento-section section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-brand">BUILT FOR YOUR TEAM</p>
            <h2 className="section-title section-title-lg">One architecture Tailored to every leader.</h2>
          </div>

          <div className="bento-grid">
            {bentoCards.map((card) => (
              <article className={`bento-card ${card.theme === 'light' ? 'bento-light' : ''} ${card.accentBg === '#F0F5FB' ? 'bento-midmarket' : ''}`} key={card.label}>
                <div className="bento-top">
                  <p className="bento-label" style={{ color: card.labelColor }}>{card.label}</p>
                  <h3 className="bento-title">{card.title}</h3>
                  <p className="bento-body">{card.body}</p>
                </div>
                <div className="bento-bottom">
                  <div className="bento-metric">
                    <span className="bento-metric-value">{card.metric}</span>
                    {card.metricLabel ? <span className="bento-metric-label">{card.metricLabel}</span> : null}
                  </div>
                  <a className="bento-link" href="#">
                    <span>{card.cta}</span>
                    <ArrowRight color="#215092" size={16} />
                  </a>
                </div>
              </article>
            ))}

            <article className="bento-card bento-ai">
              <div className="bento-top">
                <p className="bento-label bento-label-light">TECEZE AI INTELLIGENCE</p>
                <h3 className="bento-title bento-title-lg bento-title-light">
                  An embedded copilot that spots
                  <br />
                  bottlenecks before they hit your P&amp;L.
                </h3>
              </div>
              <div className="bento-ai-stats">
                <div className="bento-ai-stat">
                  <span className="bento-ai-stat-value">65%</span>
                  <span className="bento-ai-stat-label">Less manual admin</span>
                </div>
                <div className="bento-ai-stat">
                  <span className="bento-ai-stat-value">140+</span>
                  <span className="bento-ai-stat-label">Bank &amp; API links</span>
                </div>
                <div className="bento-ai-stat">
                  <span className="bento-ai-stat-value">24/7</span>
                  <span className="bento-ai-stat-label">Anomaly alerts</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==================== INDUSTRY SOLUTIONS ==================== */}
      <section className="industry section-soft">
        <div className="container industry-inner">
          <div className="section-heading section-heading-center">
            <span className="pill-badge industry-pill">
              <span className="pill-dot" aria-hidden="true" />
              TOP INDUSTRY SOLUTIONS
            </span>
            <h2 className="industry-title">
              Built for the way <span className="text-brand">you work.</span>
            </h2>
            <p className="industry-sub">
              Teceze brings tailored ERP workflows and AI copilots to the sectors
              that keep the world moving.
            </p>
          </div>

          <div className="industry-tabs" role="tablist" aria-label="Industry sectors">
            {[
              { label: 'Manufacturing', icon: 'mfg', active: true },
              { label: 'Retail', icon: 'retail', active: false },
              { label: 'Healthcare', icon: 'health', active: false },
              { label: 'Logistics', icon: 'logistics', active: false },
              { label: 'IT & Services', icon: 'it', active: false },
            ].map((tab) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={tab.active}
                className={`industry-tab ${tab.active ? 'is-active' : ''}`}
              >
                <TabIcon type={tab.icon} active={tab.active} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="industry-panel">
            <div className="industry-map">
              <img src="/images/industry-map.png" alt="Interactive AI value map" className="industry-map-img" />
            </div>
            <div className="industry-copy">
              <div className="industry-copy-top">
                <p className="eyebrow eyebrow-teal">MANUFACTURING (ERP + AI)</p>
                <span className="industry-stat-pill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12l4 4 10-9" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  28% less downtime
                </span>
              </div>
              <h3 className="industry-copy-title">
                Autonomous Production
                <br />
                &amp; MRP Intelligence
              </h3>
              <p className="industry-copy-desc">
                Connect BOMs, shop-floor scheduling and supplier
                procurement with an AI copilot that prevents bottlenecks
                before they impact output.
              </p>

              <div className="ai-copilot-box">
                <div className="ai-copilot-head">
                  <span className="ai-spark" aria-hidden="true">✦</span>
                  <span className="ai-copilot-label">Ask Teceze AI Copilot</span>
                </div>
                <div className="ai-chips">
                  <span className="ai-chip">Predict material shortages</span>
                  <span className="ai-chip">Optimize production run</span>
                </div>
                <div className="ai-response">
                  <p className="ai-response-label">AI INSIGHT</p>
                  <p className="ai-response-text">
                    &ldquo;Line 3 is trending 12% behind schedule. Shifting WO-4821
                    to Line 2 recovers output with no overtime cost.&rdquo;
                  </p>
                </div>
              </div>

              <a className="btn btn-primary industry-cta" href="#">
                <span>Book industry demo</span>
                <ArrowRight color="#FFFFFF" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MEASURABLE IMPACT ==================== */}
      <section className="impact section">
        <div className="container impact-grid">
          <div className="impact-left">
            <span className="pill-badge impact-pill">MEASURABLE IMPACT</span>
            <h2 className="impact-title">
              Built to pay for
              <br />
              itself in quarter one.
            </h2>
            <p className="impact-sub">
              Slide to match your organization headcount and see
              estimated manual reconciliation hours reclaimed every
              year.
            </p>

            <div className="calculator-card">
              <div className="calc-top">
                <div className="calc-label">
                  <span className="calc-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" stroke="#235591" strokeWidth="1.7" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke="#235591" strokeWidth="1.7"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#235591" strokeWidth="1.7" strokeLinecap="round"/></svg>
                  </span>
                  <span className="calc-label-text">Organization Headcount</span>
                </div>
                <span className="calc-pill">250 employees</span>
              </div>

              <div className="calc-slider" aria-hidden="true">
                <div className="calc-slider-track">
                  <div className="calc-slider-fill" style={{ width: '42%' }} />
                  <div className="calc-slider-thumb" style={{ left: '42%' }} />
                </div>
                <div className="calc-slider-scale">
                  <span>10</span>
                  <span>500+</span>
                </div>
              </div>

              <div className="calc-divider" />

              <div className="calc-bottom">
                <div className="calc-saved-label">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="#64748B" strokeWidth="1.6"/><path d="M12 8v4l3 2" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  <span>Estimated hours saved / year</span>
                </div>
                <span className="calc-saved-value">4,800 hrs</span>
              </div>
            </div>
          </div>

          <div className="impact-metrics">
            {metrics.map((m) => (
              <article className="metric-card" key={m.value + m.label}>
                <div className="metric-icon" style={{ backgroundColor: m.iconBg }}>
                  {m.icon}
                </div>
                <p className="metric-value" style={{ color: m.valueColor }}>{m.value}</p>
                <p className="metric-label">
                  {m.label.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 ? <br /> : null}
                    </span>
                  ))}
                </p>
                <span className={`metric-accent metric-accent-${m.accent}`} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CUSTOMER STORIES ==================== */}
      <section className="stories section-soft">
        <div className="container stories-grid">
          <div className="stories-left">
            <span className="pill-badge stories-pill">CUSTOMER STORIES</span>
            <h2 className="stories-title">
              Trusted by leaders
              <br />
              running on Teceze.
            </h2>

            <div className="story-list">
              {caseStudies.map((s) => (
                <button
                  key={s.id}
                  className={`story-item ${s.active ? 'is-active' : ''}`}
                  aria-pressed={s.active}
                >
                  <div className="story-item-left">
                    <span className={`story-icon ${s.active ? 'is-active' : ''}`}>
                      <CaseIcon type={s.icon} active={s.active} />
                    </span>
                    <span className="story-item-text">
                      <span className="story-item-name">{s.name}</span>
                      <span className="story-item-sub">{s.sub}</span>
                    </span>
                  </div>
                  <span className="story-item-right">
                    <span className="story-badge">{s.badge}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="story-chevron">
                      <path d="M9 6l6 6-6 6" stroke={s.active ? '#FFFFFF' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <article className="story-card">
            <div className="story-card-top">
              <span className="story-card-kicker">MANUFACTURING CASE STUDY</span>
              <span className="story-card-live">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="#0D9488" strokeWidth="1.6"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span>Live in 5 weeks</span>
              </span>
            </div>

            <blockquote className="story-quote">
              &ldquo;Teceze replaced four disconnected legacy tools
              and cut our multi-plant month-end close from 12
              days to 3.5 days in the first quarter.&rdquo;
            </blockquote>

            <div className="story-author">
              <div className="story-avatar" aria-hidden="true">RK</div>
              <div className="story-author-meta">
                <p className="story-author-name">Ravi Kumar</p>
                <p className="story-author-role">Chief Financial Officer, Meridian Precision Mfg</p>
              </div>
            </div>

            <div className="story-metrics">
              <div className="story-metric">
                <div className="story-metric-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#235591" strokeWidth="1.6"/><path d="M12 8v4l3 2" stroke="#235591" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </div>
                <p className="story-metric-label">Month-end close</p>
                <p className="story-metric-value brand">12d &rarr; 3.5d</p>
              </div>
              <div className="story-metric">
                <div className="story-metric-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 20V10m8 10V4m8 16v-7" stroke="#0D7A7A" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </div>
                <p className="story-metric-label">Financial accuracy</p>
                <p className="story-metric-value teal">98.2%</p>
              </div>
              <div className="story-metric">
                <div className="story-metric-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 7h6m0 0v6m0-6l-8 8-4-4-5 5" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="story-metric-label">Manual effort saved</p>
                <p className="story-metric-value dark">640 hrs/mo</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ==================== PEOPLE CTA ==================== */}
      <section className="people-cta section">
        <div className="container people-grid">
          <div className="people-copy">
            <p className="eyebrow eyebrow-brand">PEOPLE-FIRST IMPLEMENTATION</p>
            <h2 className="people-title">
              Software built for the
              <br />
              people behind every
              <br />
              decision.
            </h2>
            <p className="people-desc">
              Partner directly with our solutions architects to map your
              workflows, migrate cleanly from spreadsheets, and empower
              every team from day one.
            </p>

            <div className="people-features">
              <div className="people-feature">
                <span className="people-feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 7h11M4 12h7M4 17h5" stroke="#0D9488" strokeWidth="1.7" strokeLinecap="round"/><path d="M15 15l2 2 4-5" stroke="#0D9488" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span className="people-feature-text">Seamless<br />migration</span>
              </div>
              <div className="people-feature-divider" aria-hidden="true" />
              <div className="people-feature">
                <span className="people-feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 12a3 3 0 100-6 3 3 0 000 6zm-6 8a6 6 0 0112 0" stroke="#0D9488" strokeWidth="1.7" strokeLinecap="round"/></svg>
                </span>
                <span className="people-feature-text">Expert<br />implementation</span>
              </div>
              <div className="people-feature-divider" aria-hidden="true" />
              <div className="people-feature">
                <span className="people-feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="#0D9488" strokeWidth="1.7" strokeLinejoin="round"/></svg>
                </span>
                <span className="people-feature-text">Faster team<br />adoption</span>
              </div>
            </div>

            <a className="btn btn-primary people-btn" href="#">
              <span>Talk to an architect</span>
              <ArrowRight color="#FFFFFF" size={16} />
            </a>
          </div>

          <div className="people-visual">
            <div className="people-photo-wrap">
              <span className="people-blob people-blob-tr" aria-hidden="true" />
              <span className="people-blob people-blob-bl" aria-hidden="true" />
              <span className="people-sparkle" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M8 20h10M14 10l6 10-6 10M2 16l6 4-6 4" stroke="#14B8A6" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <div className="people-photo-card">
                <img src="/images/team.jpg" alt="Teceze team collaborating" className="people-photo" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/logo-white.png" alt="Teceze" className="footer-logo-img" />
            </div>
            <p className="footer-tagline">
              Digital Innovation &amp; Excellence. Unified enterprise resource planning for modern, resilient organizations.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-list">
              <li><a href="#">Finance &amp; Ledger</a></li>
              <li><a href="#">Inventory &amp; Supply</a></li>
              <li><a href="#">Procurement</a></li>
              <li><a href="#">HRMS &amp; Payroll</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Solutions</h4>
            <ul className="footer-list">
              <li><a href="#">Mid-Market</a></li>
              <li><a href="#">Enterprise Finance</a></li>
              <li><a href="#">Industry AI</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-list">
              <li><a href="#">ROI Benchmarks</a></li>
              <li><a href="#">Request Demo</a></li>
              <li><span className="footer-copy">&copy; 2026 Teceze</span></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}

function TabIcon({ type, active }) {
  const stroke = active ? '#FFFFFF' : '#475569'
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true }
  switch (type) {
    case 'mfg':
      return <svg {...common}><path d="M3 21V9l6 4V9l6 4V4h4v17H3z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round"/></svg>
    case 'retail':
      return <svg {...common}><path d="M6 7V6a6 6 0 1112 0v1h2l-1 14H5L4 7h2z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 10a3 3 0 006 0" stroke={stroke} strokeWidth="1.6" strokeLinecap="round"/></svg>
    case 'health':
      return <svg {...common}><path d="M12 21s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z" stroke={stroke} strokeWidth="1.6"/><path d="M12 8v5m-2.5-2.5h5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round"/></svg>
    case 'logistics':
      return <svg {...common}><path d="M3 7h10v8H3V7zm10 3h4l2 3v2h-6v-5z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round"/><circle cx="8" cy="17" r="2" stroke={stroke} strokeWidth="1.6"/><circle cx="17" cy="17" r="2" stroke={stroke} strokeWidth="1.6"/></svg>
    case 'it':
      return <svg {...common}><rect x="3" y="4" width="18" height="12" rx="2" stroke={stroke} strokeWidth="1.6"/><path d="M8 20h8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round"/></svg>
    default:
      return null
  }
}

export default App
