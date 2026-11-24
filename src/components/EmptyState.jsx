function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center border border-bbc-border bg-bbc-grey px-6 py-12 text-center ${className}`}
    >
      {Icon && (
        <span className="flex size-11 items-center justify-center bg-bbc-black text-white">
          <Icon size={20} aria-hidden="true" />
        </span>
      )}

      <h3 className="mt-4 text-base font-extrabold text-bbc-black">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-bbc-muted">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
