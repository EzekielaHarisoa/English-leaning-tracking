import { MASTERY_STATUSES } from '../utils/constants.js'
import { MASTERY_STATUS_LABELS } from '../utils/labels.js'

const STATUS_STYLES = {
  [MASTERY_STATUSES.NEW]: {
    dot: 'bg-slate-400',
    pill: 'bg-slate-100 text-slate-700',
  },
  [MASTERY_STATUSES.LEARNING]: {
    dot: 'bg-blue-500',
    pill: 'bg-blue-50 text-blue-700',
  },
  [MASTERY_STATUSES.NEEDS_PRACTICE]: {
    dot: 'bg-amber-500',
    pill: 'bg-amber-50 text-amber-800',
  },
  [MASTERY_STATUSES.MASTERED]: {
    dot: 'bg-emerald-500',
    pill: 'bg-emerald-50 text-emerald-700',
  },
}

const FALLBACK = { dot: 'bg-slate-400', pill: 'bg-slate-100 text-slate-700' }

/**
 * Mastery status pill. Labels are display concerns, so they live here rather
 * than in the stored enum values.
 */
function StatusBadge({ status, className = '' }) {
  const style = STATUS_STYLES[status] ?? FALLBACK
  const label = MASTERY_STATUS_LABELS[status] ?? status

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${style.pill} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {label}
    </span>
  )
}

export default StatusBadge
