import { useEffect, useRef, useState } from 'react'
import { Footer, Header } from './components/Layout.jsx'
import { useReveals, useScrollParallax } from './lib/motion.js'
import { findIndustry, findModule, parseHash } from './lib/routes.js'
import { About, Customers, NotFound } from './pages/Company.jsx'
import Home from './pages/Home.jsx'
import { ModulePage, Platform } from './pages/Platform.jsx'
import Roi from './pages/Roi.jsx'
import Setup from './pages/Setup.jsx'
import SignUp from './pages/SignUp.jsx'
import { IndustryPage, Solutions } from './pages/Solutions.jsx'

const PAGES = {
  '': () => ({ title: 'One intelligent platform', page: <Home /> }),
  setup: () => ({ title: 'Plans & pricing', page: <Setup /> }),
  platform: () => ({ title: 'Platform', page: <Platform /> }),
  solutions: () => ({ title: 'Solutions', page: <Solutions /> }),
  customers: () => ({ title: 'Customer stories', page: <Customers /> }),
  roi: () => ({ title: 'ROI calculator', page: <Roi /> }),
  about: () => ({ title: 'Our approach', page: <About /> }),
  demo: ({ query }) => ({ title: 'Request a demo', page: <SignUp topic={query.get('topic')} /> }),
}

function resolve(route) {
  const module = route.section === 'platform' && findModule(route.id)
  if (module) return { title: module.name, page: <ModulePage module={module} /> }
  const industry = route.section === 'industries' && findIndustry(route.id)
  if (industry) return { title: `ERP for ${industry.name}`, page: <IndustryPage industry={industry} /> }
  return Object.hasOwn(PAGES, route.path) ? PAGES[route.path](route) : { title: 'Page not found', page: <NotFound /> }
}

// The hash is the router: "#/platform/finance" is a page, "#ledger" scrolls to a homepage section.
export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const lastPath = useRef(null)
  const route = parseHash(hash)
  const { path, anchor } = route
  const { title, page } = resolve(route)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useReveals(path)
  useScrollParallax(path)

  useEffect(() => {
    document.title = path ? `${title} | Teceze ERP` : `Teceze ERP | ${title}`
    const target = anchor && document.getElementById(anchor)
    // A new page starts at the top straight away; links within a page scroll smoothly.
    const behavior = lastPath.current === path ? 'auto' : 'instant'
    lastPath.current = path
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }, [hash, path, anchor, title])

  return (
    <div className={`page ${path === 'setup' ? 'page-setup' : 'page-site'}`} id="top">
      <div className="scroll-progress" aria-hidden="true" />
      <Header section={route.section} hash={hash} />
      <div key={hash.startsWith('#/') ? hash : 'home'}>{page}</div>
      <Footer />
    </div>
  )
}
