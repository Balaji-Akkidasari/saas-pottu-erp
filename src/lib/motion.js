import { useEffect, useLayoutEffect } from 'react'

export const canAnimate = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls back once, the first time the element scrolls into view. Returns a cleanup function.
export function onceInView(el, callback, rootMargin = '0px 0px -10% 0px') {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return
    observer.disconnect()
    callback()
  }, { rootMargin })
  observer.observe(el)
  return () => observer.disconnect()
}

// [selector, effect]. Matches sharing a parent are staggered.
const REVEALS = [
  ['main .eyebrow, .badge, .lead, .ecosystem > p', 'up'],
  ['.ledger-card, .industry-card, .impact .calc, .setup-flow > section, .setup-flow form > section', 'up'],
  ['.checks li, .queue li, .story-list button, .people li, .tabs button, .tier', 'up'],
  ['.bento-card, .metrics article', 'zoom'],
  ['.eco', 'fade'],
  ['.eco-node, .eco-badge', 'up'],
  ['.eco-hub', 'zoom'],
  ['.eco-lines', 'wipe'],
  ['.summary', 'left'],
  ['.card, .steps li, .team-panel li, .sectors a, .plan-note, .roi .calc, .signup .checks li', 'up'],
  ['.preview, .signup-form, .roi-result, .cta', 'zoom'],
  ['.queue, .story-card, .people-photo', 'zoom'],
]

// Hides the listed blocks before first paint, then plays each one as it scrolls into view.
// The attribute is removed afterwards so hover styles behave normally.
export function useReveals(page) {
  useLayoutEffect(() => {
    if (!canAnimate()) return
    const cleanups = []
    const counts = new Map()
    for (const [selector, effect] of REVEALS) {
      for (const el of document.querySelectorAll(selector)) {
        if (el.closest('.hero')) continue
        const order = counts.get(el.parentElement) ?? 0
        counts.set(el.parentElement, order + 1)
        el.dataset.reveal = effect
        el.style.setProperty('--delay', `${Math.min(order, 8) * 80}ms`)
        const finish = (e) => {
          if (e && e.target !== el) return
          delete el.dataset.reveal
          delete el.dataset.shown
          el.style.removeProperty('--delay')
          el.removeEventListener('animationend', finish)
        }
        el.addEventListener('animationend', finish)
        cleanups.push(onceInView(el, () => { el.dataset.shown = '' }), finish)
      }
    }
    return () => cleanups.forEach((fn) => fn())
  }, [page])
}

// Feeds pointer position (-1..1) to CSS so hero layers can drift at different depths.
export function useParallax(ref) {
  useEffect(() => {
    const el = ref.current
    if (!canAnimate() || !window.matchMedia('(hover: hover)').matches) return
    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
    }
  }, [ref])
}

// Scroll parallax. Each visible section gets --p, running from -1 (entering at the bottom) through
// 0 (centred) to 1 (leaving at the top); the hero gets --scroll in px. motion.css decides which
// layers move. Measuring the section, not the moving layer, avoids feedback jitter.
export function useScrollParallax(page) {
  useEffect(() => {
    if (!canAnimate()) return
    const sections = [...document.querySelectorAll('main > section')]
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const boxes = sections.map((el) => el.getBoundingClientRect())
      sections.forEach((el, i) => {
        const { top, bottom, height } = boxes[i]
        if (bottom < -100 || top > vh + 100) return
        if (el.classList.contains('hero')) el.style.setProperty('--scroll', Math.max(0, window.scrollY).toFixed(0))
        else el.style.setProperty('--p', Math.max(-1, Math.min(1, (vh / 2 - (top + height / 2)) / ((vh + height) / 2))).toFixed(4))
      })
    }
    const request = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [page])
}
