import { useMemo, useState } from 'react'
import {
  REVIEW_MODES,
  REVIEW_OUTCOMES,
  SELF_RATINGS,
} from '../utils/constants.js'
import {
  buildOptions,
  isAnswerCorrect,
  outcomeFromRating,
} from '../utils/review.js'
import Button from './Button.jsx'
import Field from './Field.jsx'

const RESULT_STYLES = {
  [REVIEW_OUTCOMES.CORRECT]: 'border-emerald-600 bg-emerald-50 text-emerald-900',
  [REVIEW_OUTCOMES.PARTIAL]: 'border-amber-500 bg-amber-50 text-amber-900',
  [REVIEW_OUTCOMES.INCORRECT]: 'border-bbc-red bg-red-50 text-red-900',
}

const RESULT_LABELS = {
  [REVIEW_OUTCOMES.CORRECT]: 'Correct',
  [REVIEW_OUTCOMES.PARTIAL]: 'Close enough',
  [REVIEW_OUTCOMES.INCORRECT]: 'Not yet',
}

const RATINGS = [
  { rating: SELF_RATINGS.GOT_IT, label: 'I used it correctly' },
  { rating: SELF_RATINGS.PARTLY, label: 'Almost right' },
  { rating: SELF_RATINGS.MISSED, label: 'I could not use it' },
]

/**
 * One question, in whichever correction mode the phase uses.
 *
 * Objective modes (choice, typed) are checked locally against a normalised
 * answer; the free-production mode relies on the learner's own rating. In
 * both cases nothing is written before the learner continues, so the feedback
 * stays readable while the review is being saved.
 */
function ReviewQuestion({ entry, mode, pool, onSubmit }) {
  const [answer, setAnswer] = useState('')
  const [selected, setSelected] = useState(null)
  const [outcome, setOutcome] = useState(null)
  const [inputError, setInputError] = useState(null)
  const [saveError, setSaveError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  const isChoice = mode === REVIEW_MODES.MULTIPLE_CHOICE
  const isStructured = mode === REVIEW_MODES.STRUCTURED
  const isFree = mode === REVIEW_MODES.FREE

  const options = useMemo(
    () => (isChoice ? buildOptions(entry, pool) : []),
    [isChoice, entry, pool],
  )

  const prompt = isFree
    ? `Write your own sentence using “${entry.term}”.`
    : entry.meaning

  /** Colour the right answer green and a wrong pick red, once checked. */
  function choiceClasses(option) {
    if (outcome === null) return ''
    if (option === entry.term) {
      return 'border-emerald-600 bg-emerald-50 text-emerald-900'
    }
    if (option === selected) return 'border-bbc-red bg-red-50 text-red-900'
    return ''
  }

  function chooseOption(option) {
    setSelected(option)
    setOutcome(
      option === entry.term
        ? REVIEW_OUTCOMES.CORRECT
        : REVIEW_OUTCOMES.INCORRECT,
    )
  }

  function checkTypedAnswer() {
    if (!answer.trim()) {
      setInputError('Type your answer first.')
      return
    }

    setInputError(null)
    setOutcome(
      isAnswerCorrect(answer, entry.term)
        ? REVIEW_OUTCOMES.CORRECT
        : REVIEW_OUTCOMES.INCORRECT,
    )
  }

  async function submitAnswer(selfRating = null) {
    setIsSaving(true)
    setSaveError(null)

    try {
      await onSubmit({
        mode,
        prompt,
        expected: entry.term,
        answer: isChoice ? (selected ?? '') : answer.trim(),
        outcome: selfRating ? outcomeFromRating(selfRating) : outcome,
        selfRating: selfRating ?? undefined,
      })
    } catch (submitError) {
      setSaveError(submitError.message)
      setIsSaving(false)
    }
  }

  function rate(selfRating) {
    if (!answer.trim()) {
      setInputError('Write a sentence before rating it.')
      return
    }

    setInputError(null)
    submitAnswer(selfRating)
  }

  return (
    <div className="grid gap-4">
      <div>
        <p className="text-[10px] font-bold tracking-wide text-bbc-red uppercase">
          {isFree ? 'Use it in context' : 'Which term is this?'}
        </p>
        <p className="mt-1 text-base font-bold text-bbc-black">{prompt}</p>
      </div>

      {isChoice && (
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((option) => (
            <Button
              key={option}
              variant="secondary"
              onClick={() => chooseOption(option)}
              disabled={outcome !== null || isSaving}
              className={`h-auto justify-start px-3 py-2 text-left ${choiceClasses(option)}`}
            >
              {option}
            </Button>
          ))}
        </div>
      )}

      {isStructured && (
        <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
          <Field
            id="review-answer"
            label="Your answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && outcome === null) checkTypedAnswer()
            }}
            disabled={outcome !== null || isSaving}
            autoFocus
            autoComplete="off"
            error={inputError}
          />
          {outcome === null && (
            <Button variant="secondary" onClick={checkTypedAnswer}>
              Check
            </Button>
          )}
        </div>
      )}

      {isFree && (
        <Field
          id="review-sentence"
          label="Your sentence"
          as="textarea"
          rows={3}
          placeholder={`Use “${entry.term}” in a sentence of your own.`}
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          disabled={isSaving}
          autoFocus
          error={inputError}
        />
      )}

      {saveError && (
        <p role="alert" className="text-sm font-medium text-bbc-red">
          Your answer could not be saved: {saveError}
        </p>
      )}

      {outcome && (
        <div
          role="status"
          className={`border-l-4 px-3 py-2 text-sm ${RESULT_STYLES[outcome]}`}
        >
          <p className="font-medium">{RESULT_LABELS[outcome]}</p>
          <p className="mt-0.5">
            Expected: <span className="font-semibold">{entry.term}</span>
            {entry.translation ? ` — ${entry.translation}` : ''}
          </p>
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-2">
        {isFree ? (
          RATINGS.map(({ rating, label }) => (
            <Button
              key={rating}
              variant={rating === SELF_RATINGS.GOT_IT ? 'primary' : 'secondary'}
              onClick={() => rate(rating)}
              disabled={isSaving}
            >
              {label}
            </Button>
          ))
        ) : (
          outcome && (
            <Button onClick={() => submitAnswer()} disabled={isSaving}>
              {isSaving ? 'Saving…' : 'Continue'}
            </Button>
          )
        )}
      </div>
    </div>
  )
}

export default ReviewQuestion
