/**
 * Page heading: a small pink pill, then a heavy headline and a muted
 * standfirst — the label-over-title block of the question cards.
 */
function PageHeader({ title, description, action }) {
  return (
    <header>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex rounded-full border-2 border-ink bg-pink px-3 py-0.5 text-[10px] font-black tracking-[0.18em] text-ink uppercase">
            English Learning Tracker
          </span>
          <h2 className="mt-2 text-3xl leading-none font-black text-ink sm:text-4xl">
            {title}
          </h2>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {description && (
        <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>
      )}
    </header>
  )
}

export default PageHeader
