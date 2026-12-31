import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import { canAnimate, onceInView } from '../lib/motion.js'

function splitWords(children, counter) {
  return Children.map(children, (child) => {
    if (typeof child === 'string') {
      return child.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part
        const i = counter.n++
        return <span className="word" key={i}><span style={{ '--i': i }}>{part}</span></span>
      })
    }
    if (isValidElement(child) && child.props.children) return cloneElement(child, {}, splitWords(child.props.children, counter))
    return child
  })
}

// Heading whose words slide up one after another when it scrolls into view.
export function RevealText({ as: Tag = 'h2', children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => onceInView(ref.current, () => setShown(true)), [])
  return <Tag ref={ref} className={`words ${shown ? 'is-shown' : ''}`}>{splitWords(children, { n: 0 })}</Tag>
}

function tween(from, to, ms, onStep) {
  const start = performance.now()
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms))
    onStep(from + (to - from) * (1 - (1 - t) ** 3))
    if (t < 1) frame = requestAnimationFrame(step)
  })
  return () => cancelAnimationFrame(frame)
}

// Counts up to the number inside a label such as "99.98%" or "6 wks".
export function CountUp({ children: label }) {
  const ref = useRef(null)
  const [text, setText] = useState(label)
  useEffect(() => {
    const [, number, suffix] = label.match(/^([\d.]+)(.*)$/) ?? []
    if (!number || !canAnimate()) return
    const decimals = number.split('.')[1]?.length ?? 0
    let stop
    const unobserve = onceInView(ref.current, () => {
      stop = tween(0, Number(number), 1400, (v) => setText(v.toFixed(decimals) + suffix))
    })
    return () => {
      unobserve()
      stop?.()
    }
  }, [label])
  return <span ref={ref} className="count">{text}</span>
}

// Rolls from the previous amount to the new one; screen readers get only the final value.
export function RollingNumber({ value, format }) {
  const current = useRef(value)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (current.current === value) return
    return tween(current.current, value, canAnimate() ? 450 : 0, (v) => {
      current.current = v
      setShown(v)
    })
  }, [value])
  return <><span aria-hidden="true" className="count">{format(Math.round(shown))}</span><span className="sr-only">{format(value)}</span></>
}
