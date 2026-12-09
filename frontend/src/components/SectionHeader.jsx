export default function SectionHeader({
  badge,
  title,
  subtitle,
  actionLabel,
  onAction,
  centered = false,
}) {
  return (
    <div className={`kc-section-header ${centered ? 'kc-section-header--center' : ''}`}>
      <div className="kc-section-header__copy">
        {badge && <span className="kc-badge">{badge}</span>}
        <h2 className="kc-section-header__title">{title}</h2>
        {subtitle && <p className="kc-section-header__subtitle">{subtitle}</p>}
      </div>
      {actionLabel && onAction && (
        <button type="button" className="kc-btn kc-btn--secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
