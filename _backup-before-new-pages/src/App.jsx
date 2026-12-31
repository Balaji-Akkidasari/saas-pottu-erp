import { useEffect, useState } from 'react'
import { Footer, Header } from './components/Layout.jsx'
import { useReveals, useScrollParallax } from './lib/motion.js'
import Home from './pages/Home.jsx'
import Setup from './pages/Setup.jsx'

// Two pages, so the hash is the router: "#/setup" is the checkout, "#section" scrolls the homepage.
export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const page = hash.startsWith('#/setup') ? 'setup' : 'home'

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useReveals(page)
  useScrollParallax(page)

  useEffect(() => {
    document.title = page === 'setup' ? 'Plans & pricing | Teceze ERP' : 'Teceze ERP | One intelligent platform'
    const target = page === 'home' && hash.length > 1 && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash, page])

  return (
    <div className={`page page-${page}`} id="top">
      <div className="scroll-progress" aria-hidden="true" />
      <Header page={page} />
      {page === 'setup' ? <Setup /> : <Home />}
      <Footer />
    </div>
  )
}
