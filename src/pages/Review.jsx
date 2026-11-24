import { BookOpenCheck, ChevronRight, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PhaseStepper from '../components/PhaseStepper.jsx'
import ReviewQuestion from '../components/ReviewQuestion.jsx'
import ReviewSummary from '../components/ReviewSummary.jsx'
import { useReviewSession } from '../hooks/useReviewSession.js'
import {
  advancePhase,
  completeSession,
  recordAnswer,
  reopenSession,
} from '../services/reviewService.js'
import { SESSION_STATUSES } from '../utils/constants.js'
import { formatWeekRange } from '../utils/date.js'
import { collectMistakes } from '../utils/review.js'
import {
  FIXES_PHASE,
  getPhase,
  REVIEW_PHASES,
  SUMMARY_PHASE,
  WARMUP_PHASE,
} from '../utils/reviewPhases.js'

function Review() {
  const navigate = useNavigate()
  const { session, reviews, entries, isLoading, error } = useReviewSession()
  const [actionError, setActionError] = useState(null)
  const [isFinishing, setIsFinishing] = useState(false)

  const currentPhaseId = session?.currentPhase ?? WARMUP_PHASE
  const phase = getPhase(currentPhaseId)

  const entryById = useMemo(
    () => new Map(entries.map((entry) => [entry.id, entry])),
    [entries],
  )

  /** Items of the phase: from the stored plan, or derived for "fix mistakes". */
  const phaseEntryIds = useMemo(() => {
    if (!session || currentPhaseId === SUMMARY_PHASE) return []
    return currentPhaseId === FIXES_PHASE
      ? collectMistakes(reviews)
      : (session.plan?.[currentPhaseId] ?? [])
  }, [session, reviews, currentPhaseId])

  const answeredIds = useMemo(
    () =>
      new Set(
        reviews
          .filter((review) => review.phase === currentPhaseId)
          .map((review) => review.entryId),
      ),
    [reviews, currentPhaseId],
  )

  const pendingEntries = useMemo(
    () =>
      phaseEntryIds
        .map((id) => entryById.get(id))
        .filter((entry) => entry && !answeredIds.has(entry.id)),
    [phaseEntryIds, entryById, answeredIds],
  )

  const weekLabel = session
    ? formatWeekRange(session.weekStart, session.weekEnd)
    : ''

  async function handleAdvance(nextPhase) {
    setActionError(null)
    try {
      await advancePhase(session.id, nextPhase)
    } catch (advanceError) {
      setActionError(advanceError.message)
    }
  }

  function handleAnswer(entryId, payload) {
    return recordAnswer({
      ...payload,
      entryId,
      sessionId: session.id,
      phase: currentPhaseId,
    })
  }

  async function handleFinish() {
    setActionError(null)
    setIsFinishing(true)
    try {
      await completeSession(session.id)
    } catch (finishError) {
      setActionError(finishError.message)
      setIsFinishing(false)
    }
  }

  const header = (
    <header>
      <h2 className="text-2xl font-semibold tracking-tight">Weekly Review</h2>
      <p className="mt-1 text-sm text-slate-500">
        {weekLabel
          ? `Week ${weekLabel} · answers are saved as you go, so you can stop and resume.`
          : 'Monday to Sunday revision session.'}
      </p>
    </header>
  )

  if (error) {
    return (
      <section className="space-y-6">
        {header}
        <p role="alert" className="text-sm text-red-600">
          This week's review could not be loaded: {error.message}
        </p>
      </section>
    )
  }

  if (isLoading || !session) {
    return (
      <section className="space-y-6">
        {header}
        <p className="text-sm text-slate-500">Preparing this week's session…</p>
      </section>
    )
  }

  if (entries.length === 0) {
    return (
      <section className="space-y-6">
        {header}
        <EmptyState
          icon={BookOpenCheck}
          title="Nothing to review yet"
          description="Add a few words, idioms or grammar points to the Library, then come back to build this week's session."
          action={
            <Button onClick={() => navigate('/library')}>Go to the Library</Button>
          }
        />
      </section>
    )
  }

  if (session.status === SESSION_STATUSES.COMPLETED) {
    return (
      <section className="space-y-6">
        {header}
        <Card title="Session complete" description={weekLabel}>
          <ReviewSummary entries={entries} reviews={reviews} />
        </Card>
        <div className="flex justify-end">
          <Button
            variant="secondary"
            onClick={() => reopenSession(session.id)}
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reopen session
          </Button>
        </div>
      </section>
    )
  }

  const nextPhase = Math.min(currentPhaseId + 1, SUMMARY_PHASE)
  const isFixPhase = currentPhaseId === FIXES_PHASE

  const emptyMessage =
    phaseEntryIds.length > 0
      ? 'All questions in this phase are answered.'
      : isFixPhase
        ? 'No mistakes to fix — nothing was missed in this session.'
        : 'There is nothing to review in this phase yet. Add more entries to the Library to fill it.'

  const footer =
    currentPhaseId === SUMMARY_PHASE ? (
      <Button onClick={handleFinish} disabled={isFinishing}>
        {isFinishing ? 'Finishing…' : 'Finish session'}
      </Button>
    ) : pendingEntries.length === 0 ? (
      <Button onClick={() => handleAdvance(nextPhase)}>
        {isFixPhase ? 'See summary' : 'Next phase'}
        <ChevronRight size={16} aria-hidden="true" />
      </Button>
    ) : null

  return (
    <section className="space-y-6">
      {header}
      <PhaseStepper currentPhase={currentPhaseId} />

      {actionError && (
        <p role="alert" className="text-sm text-red-600">
          {actionError}
        </p>
      )}

      <Card
        title={`Phase ${phase.id} of ${REVIEW_PHASES.length} · ${phase.title}`}
        description={phase.description}
        action={
          phaseEntryIds.length > 0 && currentPhaseId !== SUMMARY_PHASE ? (
            <span className="text-xs text-slate-500">
              {Math.min(answeredIds.size, phaseEntryIds.length)}/
              {phaseEntryIds.length}
            </span>
          ) : null
        }
      >
        {currentPhaseId === SUMMARY_PHASE ? (
          <ReviewSummary entries={entries} reviews={reviews} />
        ) : pendingEntries.length > 0 ? (
          <ReviewQuestion
            key={`${currentPhaseId}-${pendingEntries[0].id}`}
            entry={pendingEntries[0]}
            mode={phase.mode}
            pool={entries}
            onSubmit={(payload) => handleAnswer(pendingEntries[0].id, payload)}
          />
        ) : (
          <p className="text-sm text-slate-600">{emptyMessage}</p>
        )}
      </Card>

      {footer && <div className="flex justify-end">{footer}</div>}
    </section>
  )
}

export default Review
