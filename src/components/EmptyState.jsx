function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center ${className}`}
    >
      {Icon && (
        <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <Icon size={20} aria-hidden="true" />
        </span>
      )}

      <h3 className="mt-3 text-sm font-semibold text-slate-900">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
