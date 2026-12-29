// Thin wrapper around Font Awesome (solid set, bundled by styles.css).
// Usage: <Icon name="rocket" />

export default function Icon({ name, className = '' }) {
  return (
    <i className={`fa-solid fa-${name} ${className}`.trim()} aria-hidden="true" />
  )
}
