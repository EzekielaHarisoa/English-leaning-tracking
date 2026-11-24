import { ENTRY_TYPES, MASTERY_STATUSES } from './constants.js'

/** Display names. Stored values never change when a label is reworded. */
export const ENTRY_TYPE_LABELS = Object.freeze({
  [ENTRY_TYPES.VOCABULARY]: 'Vocabulary',
  [ENTRY_TYPES.IDIOM]: 'Idiom',
  [ENTRY_TYPES.PHRASAL_VERB]: 'Phrasal verb',
  [ENTRY_TYPES.GRAMMAR]: 'Grammar',
})

/** What the "term" field is called for each category. */
export const ENTRY_TYPE_TERM_LABELS = Object.freeze({
  [ENTRY_TYPES.VOCABULARY]: 'Word',
  [ENTRY_TYPES.IDIOM]: 'Idiom',
  [ENTRY_TYPES.PHRASAL_VERB]: 'Phrasal verb',
  [ENTRY_TYPES.GRAMMAR]: 'Grammar point',
})

export const MASTERY_STATUS_LABELS = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'New',
  [MASTERY_STATUSES.LEARNING]: 'Learning',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'Needs Practice',
  [MASTERY_STATUSES.MASTERED]: 'Mastered',
})
