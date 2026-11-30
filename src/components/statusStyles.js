import { MASTERY_STATUSES } from '../utils/constants.js'

/** The colour of each mastery level, shared by badges and progress bars. */
export const STATUS_DOT_CLASSES = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'bg-[#bdb3a4]',
  [MASTERY_STATUSES.LEARNING]: 'bg-[#7fb6e0]',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'bg-[#e0ad3a]',
  [MASTERY_STATUSES.MASTERED]: 'bg-[#57a377]',
})

export const STATUS_PILL_CLASSES = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'border-ink/20 bg-card text-muted',
  [MASTERY_STATUSES.LEARNING]: 'border-ink/20 bg-sky text-[#1d3f5b]',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'border-ink/20 bg-butter text-[#5a3d00]',
  [MASTERY_STATUSES.MASTERED]: 'border-ink/20 bg-mint text-[#16452c]',
})
