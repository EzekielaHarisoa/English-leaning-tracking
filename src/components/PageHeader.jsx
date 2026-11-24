/**
 * Page heading: a red rule, a heavy headline and a grey standfirst, as on a
 * news section page. `action` sits on the right when a page has one.
 */
function PageHeader({ title, description, action }) {
  return (
    <header className="border-t-4 border-t-bbc-red pt-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-3xl leading-none font-extrabold text-bbc-black sm:text-4xl">
          {title}
        </h2>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {description && (
        <p className="mt-2 max-w-2xl text-sm text-bbc-muted">{description}</p>
      )}
    </header>
  )
}

export default PageHeader
