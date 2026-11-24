import {
  MASTERY_STATUSES,
  REVIEW_MODES,
  REVIEW_OUTCOMES,
} from './constants.js'

/** Correct answers needed before an item can be considered mastered. */
const MASTERY_CORRECT_ANSWERS = 3

const PRODUCTION_MODES = [REVIEW_MODES.STRUCTURED, REVIEW_MODES.FREE]

/**
 * Next mastery status for one item, from its current status and its whole
 * revision history. Pure and deterministic: the same answers always produce
 * the same ladder.
 *
 * - wrong answer      → needs_practice (a brand-new item simply becomes "learning")
 * - partial answer    → progresses to learning, a mastered item slips to needs_practice
 * - correct answer    → learning, and mastered once three correct answers exist,
 *                       at least one of them typed or produced by the learner
 */
export function computeNextStatus({ statusBefore, history = [], outcome, mode }) {
  const isNew = statusBefore === MASTERY_STATUSES.NEW

  if (outcome === REVIEW_OUTCOMES.INCORRECT) {
    return isNew ? MASTERY_STATUSES.LEARNING : MASTERY_STATUSES.NEEDS_PRACTICE
  }

  if (outcome === REVIEW_OUTCOMES.PARTIAL) {
    if (isNew) return MASTERY_STATUSES.LEARNING
    return statusBefore === MASTERY_STATUSES.MASTERED
      ? MASTERY_STATUSES.NEEDS_PRACTICE
      : statusBefore
  }

  if (statusBefore === MASTERY_STATUSES.MASTERED) {
    return MASTERY_STATUSES.MASTERED
  }

  const correctAnswers =
    history.filter((review) => review.outcome === REVIEW_OUTCOMES.CORRECT).length + 1

  const hasProductionAnswer =
    PRODUCTION_MODES.includes(mode) ||
    history.some(
      (review) =>
        review.outcome === REVIEW_OUTCOMES.CORRECT &&
        PRODUCTION_MODES.includes(review.mode),
    )

  if (correctAnswers >= MASTERY_CORRECT_ANSWERS && hasProductionAnswer) {
    return MASTERY_STATUSES.MASTERED
  }

  return MASTERY_STATUSES.LEARNING
}
