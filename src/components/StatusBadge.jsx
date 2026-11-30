import { MASTERY_STATUS_LABELS } from '../utils/labels.js'
import { STATUS_DOT_CLASSES, STATUS_PILL_CLASSES } from './statusStyles.js'

const FALLBACK = { dot: 'bg-[#bdb3a4]', pill: 'border-ink/20 bg-card text-muted' }

/**
 * Mastery status label. Labels are display concerns, so they live here rather
 * than in the stored enum values.
 */
function StatusBadge({ status, className = '' }) {
  const dot = STATUS_DOT_CLASSES[status]
  const pill = STATUS_PILL_CLASSES[status]
  const style = dot && pill ? { dot, pill } : FALLBACK
  const label = MASTERY_STATUS_LABELS[status] ?? status

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${style.pill} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {label}
    </span>
  )
}

export default StatusBadge
