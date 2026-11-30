/**
 * Horizontal bar split proportionally between segments, e.g. the mastery mix
 * of a category or the outcomes of a week.
 *
 * Segments are `{ key, value, className, label }`; they are drawn in the
 * order given, and the value in `total` sets the scale (so a bar can show a
 * subset of the whole).
 */
function StackedBar({ segments, total, className = '' }) {
  const visible = segments.filter((segment) => segment.value > 0)
  const description = visible
    .map((segment) => `${segment.label}: ${segment.value}`)
    .join(', ')

  return (
    <div
      role="img"
      aria-label={description || 'No data'}
      title={description || undefined}
      className={`flex h-2.5 overflow-hidden rounded-full border border-ink/15 bg-pink-soft ${className}`}
    >
      {visible.map((segment) => (
        <span
          key={segment.key}
          className={segment.className}
          style={{ width: `${(segment.value / total) * 100}%` }}
        />
      ))}
    </div>
  )
}

export default StackedBar
