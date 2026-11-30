function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/30 bg-card/70 px-6 py-12 text-center ${className}`}
    >
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink">
          <Icon size={20} aria-hidden="true" />
        </span>
      )}

      <h3 className="mt-4 text-base font-black text-ink">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
