import { liveQuery } from 'dexie'
import { db } from '../database/db.js'
import {
  MASTERY_STATUSES,
  SESSION_STATUSES,
} from '../utils/constants.js'
import { addDays, getWeekStart, toISODate } from '../utils/date.js'
import { computeNextStatus } from '../utils/mastery.js'
import {
  MAINTENANCE_PHASE,
  PRODUCTION_PHASE,
  RECALL_PHASE,
  SUMMARY_PHASE,
  WARMUP_PHASE,
} from '../utils/reviewPhases.js'

/** How many items each phase puts on the plan; fixes and summary derive theirs. */
const PLAN_SIZE = {
  [WARMUP_PHASE]: 6,
  [RECALL_PHASE]: 6,
  [PRODUCTION_PHASE]: 4,
  [MAINTENANCE_PHASE]: 4,
}

function byOldestPractice(a, b) {
  return (a.updatedAt ?? a.createdAt).localeCompare(b.updatedAt ?? b.createdAt)
}

/** Up to `count` ids starting at `offset`, wrapping around, never repeated. */
function pickIds(pool, offset, count) {
  if (pool.length === 0) return []

  const start = offset % pool.length
  const total = Math.min(count, pool.length)

  return Array.from(
    { length: total },
    (_, index) => pool[(start + index) % pool.length].id,
  )
}

/**
 * Splits the library by need: everything not mastered drives the practice
 * phases, while mastered items are only re-checked in Maintenance.
 */
function buildPlan(entries) {
  const sorted = [...entries].sort(byOldestPractice)
  const active = sorted.filter((entry) => entry.status !== MASTERY_STATUSES.MASTERED)
  const mastered = sorted.filter((entry) => entry.status === MASTERY_STATUSES.MASTERED)
  const practicePool = active.length > 0 ? active : sorted

  return {
    // A choice question needs at least two terms in the library.
    [WARMUP_PHASE]:
      entries.length > 1 ? pickIds(practicePool, 0, PLAN_SIZE[WARMUP_PHASE]) : [],
    [RECALL_PHASE]: pickIds(
      practicePool,
      Math.ceil(practicePool.length / 2),
      PLAN_SIZE[RECALL_PHASE],
    ),
    [PRODUCTION_PHASE]: pickIds(practicePool, 1, PLAN_SIZE[PRODUCTION_PHASE]),
    [MAINTENANCE_PHASE]: pickIds(mastered, 0, PLAN_SIZE[MAINTENANCE_PHASE]),
  }
}

/**
 * A session planned while the library was still empty would stay empty all
 * week, so an untouched empty plan is rebuilt from the current entries.
 */
async function withUsablePlan(session) {
  const hasItems = Object.values(session.plan ?? {}).some(
    (ids) => ids && ids.length > 0,
  )

  if (session.status !== SESSION_STATUSES.IN_PROGRESS || hasItems) {
    return session
  }

  const entries = await db.entries.toArray()
  if (entries.length === 0) return session

  const plan = buildPlan(entries)
  await db.reviewSessions.update(session.id, { plan })
  return { ...session, plan }
}

/**
 * The current Monday–Sunday session, created on first visit. The unique
 * `&weekStart` index guarantees a single session per week.
 */
export async function ensureWeeklySession() {
  const weekStartDate = getWeekStart(new Date())
  const weekStart = toISODate(weekStartDate)

  const existing = await db.reviewSessions.where('weekStart').equals(weekStart).first()
  if (existing) return withUsablePlan(existing)

  const entries = await db.entries.toArray()
  const session = {
    id: crypto.randomUUID(),
    weekStart,
    weekEnd: toISODate(addDays(weekStartDate, 6)),
    status: SESSION_STATUSES.IN_PROGRESS,
    currentPhase: WARMUP_PHASE,
    plan: buildPlan(entries),
    startedAt: new Date().toISOString(),
  }

  try {
    await db.reviewSessions.add(session)
    return session
  } catch (error) {
    // Two mounts can race on the unique index; whichever lost simply reads back.
    const raced = await db.reviewSessions.where('weekStart').equals(weekStart).first()
    if (raced) return raced
    throw error
  }
}

/** Observable of { session, reviews, entries } for the current week. */
export function watchWeeklySession() {
  const weekStart = toISODate(getWeekStart(new Date()))

  return liveQuery(async () => {
    const session = await db.reviewSessions.where('weekStart').equals(weekStart).first()
    if (!session) return { session: null, reviews: [], entries: [] }

    const [reviews, entries] = await Promise.all([
      db.reviews.where('sessionId').equals(session.id).toArray(),
      db.entries.toArray(),
    ])

    return {
      session,
      reviews: reviews.sort((a, b) => a.reviewedAt.localeCompare(b.reviewedAt)),
      entries,
    }
  })
}

/**
 * Stores one immutable review, then applies the status transition it implies.
 * Both writes share a transaction, so an entry can never be updated without
 * the review that justifies it.
 */
export async function recordAnswer({
  sessionId,
  entryId,
  phase,
  mode,
  prompt,
  expected,
  answer,
  outcome,
  selfRating,
}) {
  return db.transaction(
    'rw',
    db.reviews,
    db.entries,
    db.reviewSessions,
    async () => {
      const [entry, session] = await Promise.all([
        db.entries.get(entryId),
        db.reviewSessions.get(sessionId),
      ])

      if (!entry || !session) {
        throw new Error('This review can no longer be saved.')
      }

      const history = await db.reviews.where('entryId').equals(entryId).toArray()
      const statusAfter = computeNextStatus({
        statusBefore: entry.status,
        history,
        outcome,
        mode,
      })

      const review = {
        id: crypto.randomUUID(),
        entryId,
        sessionId,
        reviewedAt: new Date().toISOString(),
        weekStart: session.weekStart,
        phase,
        mode,
        prompt,
        expected,
        answer: answer ?? '',
        outcome,
        statusBefore: entry.status,
        statusAfter,
      }

      if (selfRating) review.selfRating = selfRating

      await db.reviews.add(review)

      if (statusAfter !== entry.status) {
        await db.entries.update(entryId, {
          status: statusAfter,
          updatedAt: review.reviewedAt,
        })
      }

      return review
    },
  )
}

export async function advancePhase(sessionId, phase) {
  await db.reviewSessions.update(sessionId, { currentPhase: phase })
}

export async function completeSession(sessionId) {
  await db.reviewSessions.update(sessionId, {
    status: SESSION_STATUSES.COMPLETED,
    currentPhase: SUMMARY_PHASE,
    completedAt: new Date().toISOString(),
  })
}

/** Completion is reversible: reviewing again keeps every existing answer. */
export async function reopenSession(sessionId) {
  await db.reviewSessions.update(sessionId, {
    status: SESSION_STATUSES.IN_PROGRESS,
    currentPhase: SUMMARY_PHASE,
    completedAt: undefined,
  })
}
