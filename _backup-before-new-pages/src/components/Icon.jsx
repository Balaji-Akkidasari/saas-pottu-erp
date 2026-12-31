// Renders an exported Figma asset from /public/images/figma at its design size.
export default function Icon({ name, size = 16, width = size, height = size, className, alt = '' }) {
  return <img src={`/images/figma/${name}.svg`} alt={alt} width={width} height={height} className={className} />
}

export function ArrowRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Chevron({ dir = 'right', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={dir === 'down' ? 'M5 9l7 7 7-7' : 'M9 5l7 7-7 7'}
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}
