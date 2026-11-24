import { useMemo } from 'react'
import {
  REVIEW_OUTCOMES,
  REVIEW_OUTCOME_VALUES,
} from '../utils/constants.js'
import StatusBadge from './StatusBadge.jsx'

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 px-3 py-2">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-0.5 text-lg font-semibold text-slate-900">{value}</dd>
    </div>
  )
}

/** Results of the session: answer accuracy, then every status that moved. */
function ReviewSummary({ reviews, entries }) {
  const entryById = useMemo(
    () => new Map(entries.map((entry) => [entry.id, entry])),
    [entries],
  )

  const counts = useMemo(() => {
    const result = Object.fromEntries(
      REVIEW_OUTCOME_VALUES.map((outcome) => [outcome, 0]),
    )

    for (const review of reviews) {
      result[review.outcome] = (result[review.outcome] ?? 0) + 1
    }

    return result
  }, [reviews])

  const transitions = useMemo(() => {
    const firstAnswer = new Map()
    const lastAnswer = new Map()

    for (const review of reviews) {
      if (!firstAnswer.has(review.entryId)) firstAnswer.set(review.entryId, review)
      lastAnswer.set(review.entryId, review)
    }

    return [...firstAnswer.entries()]
      .map(([entryId, start]) => ({
        entryId,
        before: start.statusBefore,
        after: lastAnswer.get(entryId).statusAfter,
      }))
      .filter(({ before, after }) => before !== after)
  }, [reviews])

  if (reviews.length === 0) {
    return <p className="text-sm text-slate-500">No answers recorded yet.</p>
  }

  return (
    <div className="grid gap-5">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Answers" value={reviews.length} />
        <Stat label="Correct" value={counts[REVIEW_OUTCOMES.CORRECT]} />
        <Stat label="Partial" value={counts[REVIEW_OUTCOMES.PARTIAL]} />
        <Stat label="Incorrect" value={counts[REVIEW_OUTCOMES.INCORRECT]} />
      </dl>

      <div>
        <h4 className="text-sm font-semibold text-slate-900">Mastery changes</h4>

        {transitions.length === 0 ? (
          <p className="mt-1 text-sm text-slate-500">
            No status changed in this session.
          </p>
        ) : (
          <ul className="mt-2 grid gap-2">
            {transitions.map(({ entryId, before, after }) => (
              <li
                key={entryId}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                <span className="font-medium text-slate-900">
                  {entryById.get(entryId)?.term ?? 'Deleted entry'}
                </span>
                <StatusBadge status={before} />
                <span className="text-slate-400" aria-hidden="true">
                  →
                </span>
                <StatusBadge status={after} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default ReviewSummary
