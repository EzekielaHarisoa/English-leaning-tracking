import { MASTERY_STATUSES } from '../utils/constants.js'

/** The colour of each mastery level, shared by badges and progress bars. */
export const STATUS_DOT_CLASSES = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'bg-slate-400',
  [MASTERY_STATUSES.LEARNING]: 'bg-blue-600',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'bg-amber-500',
  [MASTERY_STATUSES.MASTERED]: 'bg-emerald-600',
})

export const STATUS_PILL_CLASSES = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'bg-bbc-grey text-bbc-black',
  [MASTERY_STATUSES.LEARNING]: 'bg-blue-50 text-blue-900',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'bg-amber-50 text-amber-900',
  [MASTERY_STATUSES.MASTERED]: 'bg-emerald-50 text-emerald-900',
})
