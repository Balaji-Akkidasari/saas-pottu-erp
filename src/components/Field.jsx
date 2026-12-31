import Icon from './Icon.jsx'

export default function Field({ label, icon, wide, children }) {
  return (
    <label className={`field ${wide ? 'is-wide' : ''} ${icon ? 'has-icon' : ''}`}>
      <span>{label}</span>
      <div>{icon && <Icon name={icon} className="field-icon" />}{children}</div>
    </label>
  )
}
