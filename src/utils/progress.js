import {
  ENTRY_TYPES,
  ENTRY_TYPE_VALUES,
  MASTERY_STATUSES,
  REVIEW_OUTCOMES,
} from './constants.js'
import { countBy } from './counts.js'
import { addDays, getWeekStart, toISODate } from './date.js'

/**
 * Pure aggregations behind the Progress page.
 *
 * Everything is derived from stored rows: entry statuses give the current
 * mastery picture, and each review carries the `weekStart` and the status
 * transition it caused, which is all the history a chart needs.
 */

export const WEEK_COUNT = 6

/** Status counts, mastered total and share for one set of entries. */
export function masteryProfile(entries) {
  const counts = countBy(entries, 'status')
  const total = entries.length
  const mastered = counts[MASTERY_STATUSES.MASTERED] ?? 0

  return {
    total,
    counts,
    mastered,
    masteredShare: total === 0 ? 0 : Math.round((mastered / total) * 100),
  }
}

/**
 * One row per type, so an empty type still shows up as zero. The superseded
 * "vocabulary" type only appears when older entries still use it.
 */
export function categoryMastery(entries) {
  return ENTRY_TYPE_VALUES.map((type) => ({
    type,
    ...masteryProfile(entries.filter((entry) => entry.type === type)),
  })).filter(
    (row) => row.type !== ENTRY_TYPES.VOCABULARY || row.total > 0,
  )
}

export function reviewSummary(reviews) {
  const counts = countBy(reviews, 'outcome')
  const total = reviews.length
  const correct = counts[REVIEW_OUTCOMES.CORRECT] ?? 0

  return {
    total,
    correct,
    accuracy: total === 0 ? 0 : Math.round((correct / total) * 100),
  }
}

/**
 * One bucket per calendar week, oldest first. Weeks without reviews are kept
 * so a gap in practice is visible rather than silently collapsed.
 */
export function weeklyActivity(reviews, weekCount = WEEK_COUNT, now = new Date()) {
  const currentStart = getWeekStart(now)
  const buckets = new Map()

  for (let index = weekCount - 1; index >= 0; index -= 1) {
    const weekStart = toISODate(addDays(currentStart, -7 * index))
    buckets.set(weekStart, {
      weekStart,
      total: 0,
      correct: 0,
      partial: 0,
      incorrect: 0,
      mastered: 0,
    })
  }

  for (const review of reviews) {
    const bucket = buckets.get(review.weekStart)
    if (!bucket) continue

    bucket.total += 1

    if (review.outcome === REVIEW_OUTCOMES.CORRECT) bucket.correct += 1
    else if (review.outcome === REVIEW_OUTCOMES.PARTIAL) bucket.partial += 1
    else bucket.incorrect += 1

    const becameMastered =
      review.statusAfter === MASTERY_STATUSES.MASTERED &&
      review.statusBefore !== MASTERY_STATUSES.MASTERED

    if (becameMastered) bucket.mastered += 1
  }

  return [...buckets.values()].map((bucket) => ({
    ...bucket,
    accuracy:
      bucket.total === 0
        ? 0
        : Math.round((bucket.correct / bucket.total) * 100),
  }))
}
