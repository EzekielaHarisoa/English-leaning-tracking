import { REVIEW_OUTCOMES, SELF_RATINGS } from './constants.js'
import { FIXES_PHASE, SUMMARY_PHASE } from './reviewPhases.js'

const LEADING_ARTICLE = /^(to|the|a|an)\s+/

/**
 * Comparison-friendly form of a learner answer: case, accents, punctuation,
 * hyphens and a leading "to"/"the" are ignored, because "To Give Up" and
 * "give-up" are the same answer to a human.
 */
export function normalizeAnswer(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/-/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(LEADING_ARTICLE, '')
    .trim()
}

export function isAnswerCorrect(answer, expected) {
  const given = normalizeAnswer(answer)
  return given.length > 0 && given === normalizeAnswer(expected)
}

const RATING_OUTCOMES = {
  [SELF_RATINGS.GOT_IT]: REVIEW_OUTCOMES.CORRECT,
  [SELF_RATINGS.PARTLY]: REVIEW_OUTCOMES.PARTIAL,
  [SELF_RATINGS.MISSED]: REVIEW_OUTCOMES.INCORRECT,
}

export function outcomeFromRating(rating) {
  return RATING_OUTCOMES[rating] ?? REVIEW_OUTCOMES.INCORRECT
}

function shuffle(items) {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swapWith]] = [result[swapWith], result[index]]
  }
  return result
}

const OPTION_COUNT = 4

/**
 * One correct term plus three distractors taken from the same category first,
 * so a multiple-choice question tests the vocabulary rather than the topic.
 */
export function buildOptions(entry, pool) {
  const others = pool.filter(
    (candidate) => candidate.id !== entry.id && candidate.term !== entry.term,
  )
  const sameType = others.filter((candidate) => candidate.type === entry.type)
  const otherTypes = others.filter((candidate) => candidate.type !== entry.type)

  const distractors = [...shuffle(sameType), ...shuffle(otherTypes)]
    .slice(0, OPTION_COUNT - 1)
    .map((candidate) => candidate.term)

  return shuffle([entry.term, ...distractors])
}

/**
 * Entries that still need work: the last answer of phases 1–4 was partial or
 * wrong. Answers given in the fix phase itself do not count, so a retried item
 * is not queued twice.
 */
export function collectMistakes(reviews) {
  const lastAnswerByEntry = new Map()

  for (const review of reviews) {
    if (review.phase === FIXES_PHASE || review.phase === SUMMARY_PHASE) continue
    lastAnswerByEntry.set(review.entryId, review)
  }

  return [...lastAnswerByEntry.values()]
    .filter((review) => review.outcome !== REVIEW_OUTCOMES.CORRECT)
    .map((review) => review.entryId)
}

