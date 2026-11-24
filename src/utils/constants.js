/**
 * Domain constants shared by the data layer (and, later, the UI).
 *
 * Values are persisted as-is in IndexedDB, so they are part of the storage
 * contract: snake_case, no accents, and never renamed without a migration.
 * Display labels ("Needs Practice", "Phrasal verbs", …) live in the UI layer.
 */

export const DB_NAME = 'english-learning-tracker'

/** Payload version written by the JSON export. */
export const SCHEMA_VERSION = 1

/** The four learning categories supported by the app. */
export const ENTRY_TYPES = Object.freeze({
  VOCABULARY: 'vocabulary',
  IDIOM: 'idiom',
  PHRASAL_VERB: 'phrasal_verb',
  GRAMMAR: 'grammar',
})

export const ENTRY_TYPE_VALUES = Object.freeze(Object.values(ENTRY_TYPES))

export const MASTERY_STATUSES = Object.freeze({
  NEW: 'new',
  LEARNING: 'learning',
  NEEDS_PRACTICE: 'needs_practice',
  MASTERED: 'mastered',
})

export const MASTERY_STATUS_VALUES = Object.freeze(Object.values(MASTERY_STATUSES))

/** Progression order, used to sort and filter without hardcoding strings. */
export const MASTERY_STATUS_ORDER = Object.freeze([
  MASTERY_STATUSES.NEW,
  MASTERY_STATUSES.LEARNING,
  MASTERY_STATUSES.NEEDS_PRACTICE,
  MASTERY_STATUSES.MASTERED,
])

/** How an answer was corrected during a review. */
export const REVIEW_MODES = Object.freeze({
  MULTIPLE_CHOICE: 'multiple_choice',
  STRUCTURED: 'structured',
  FREE: 'free',
})

export const REVIEW_MODE_VALUES = Object.freeze(Object.values(REVIEW_MODES))

/** Normalised result of one answer, whatever the correction mode. */
export const REVIEW_OUTCOMES = Object.freeze({
  CORRECT: 'correct',
  PARTIAL: 'partial',
  INCORRECT: 'incorrect',
})

export const REVIEW_OUTCOME_VALUES = Object.freeze(Object.values(REVIEW_OUTCOMES))

/** Self-assessment, only used when REVIEW_MODES.FREE applies. */
export const SELF_RATINGS = Object.freeze({
  GOT_IT: 'got_it',
  PARTLY: 'partly',
  MISSED: 'missed',
})

export const SELF_RATING_VALUES = Object.freeze(Object.values(SELF_RATINGS))

export const SESSION_STATUSES = Object.freeze({
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
})

export const SESSION_STATUS_VALUES = Object.freeze(Object.values(SESSION_STATUSES))

