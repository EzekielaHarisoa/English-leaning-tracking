function Card({ title, description, action, children, className = '', ...props }) {
  const hasHeader = title || description || action

  return (
    <section
      className={`border border-bbc-border border-t-2 border-t-bbc-black bg-white ${className}`}
      {...props}
    >
      {hasHeader && (
        <header className="flex items-start justify-between gap-4 border-b border-bbc-border px-4 py-3">
          <div className="min-w-0">
            {title && (
              <h3 className="text-sm font-extrabold text-bbc-black">{title}</h3>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-bbc-muted">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}

      <div className="px-4 py-4">{children}</div>
    </section>
  )
}

export default Card
