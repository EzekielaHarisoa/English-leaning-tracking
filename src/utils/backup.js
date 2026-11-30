import {
  DB_NAME,
  ENTRY_TYPE_VALUES,
  MASTERY_STATUS_VALUES,
  REVIEW_MODE_VALUES,
  REVIEW_OUTCOME_VALUES,
  SCHEMA_VERSION,
  SESSION_STATUS_VALUES,
} from './constants.js'
import { REVIEW_PHASES } from './reviewPhases.js'

/**
 * The JSON backup format and its validation.
 *
 * The parser is deliberately strict about the storage contract (tables,
 * required fields, enum values) and forgiving about anything the app does not
 * read, so an imported file can never produce entries the review engine would
 * choke on. Everything here is pure: no database, no DOM.
 */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const PHASE_IDS = REVIEW_PHASES.map((phase) => phase.id)
const OPTIONAL_ENTRY_TEXT_FIELDS = [
  'translation',
  'synonyms',
  'antonyms',
  'example',
  'notes',
  'category',
  'date',
]

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function check(condition, message) {
  if (!condition) throw new Error(message)
}

function checkEntry(entry, index) {
  const where = `Entry #${index + 1}`

  check(isPlainObject(entry), `${where} is not an object.`)
  check(isText(entry.id), `${where} has no id.`)
  check(isText(entry.term), `${where} has no term.`)
  check(isText(entry.meaning), `${where} has no meaning.`)
  check(
    ENTRY_TYPE_VALUES.includes(entry.type),
    `${where} has an unknown category ("${entry.type}").`,
  )
  check(
    MASTERY_STATUS_VALUES.includes(entry.status),
    `${where} has an unknown status ("${entry.status}").`,
  )
  check(
    isText(entry.createdAt) && isText(entry.updatedAt),
    `${where} is missing its timestamps.`,
  )

  for (const field of OPTIONAL_ENTRY_TEXT_FIELDS) {
    check(
      entry[field] === undefined || typeof entry[field] === 'string',
      `${where} has an invalid "${field}".`,
    )
  }

  check(
    entry.date === undefined || ISO_DATE.test(entry.date),
    `${where} has an invalid date.`,
  )
}

function checkReview(review, index) {
  const where = `Review #${index + 1}`

  check(isPlainObject(review), `${where} is not an object.`)
  check(isText(review.id), `${where} has no id.`)
  check(isText(review.entryId), `${where} has no entry.`)
  check(isText(review.sessionId), `${where} has no session.`)
  check(isText(review.reviewedAt), `${where} has no date.`)
  check(ISO_DATE.test(review.weekStart), `${where} has an invalid week.`)
  check(PHASE_IDS.includes(review.phase), `${where} has an unknown phase.`)
  check(
    REVIEW_MODE_VALUES.includes(review.mode),
    `${where} has an unknown correction mode.`,
  )
  check(
    REVIEW_OUTCOME_VALUES.includes(review.outcome),
    `${where} has an unknown outcome.`,
  )
  check(
    MASTERY_STATUS_VALUES.includes(review.statusBefore) &&
      MASTERY_STATUS_VALUES.includes(review.statusAfter),
    `${where} has an unknown status transition.`,
  )
  check(typeof review.answer === 'string', `${where} has an invalid answer.`)
}

function checkSession(session, index) {
  const where = `Session #${index + 1}`

  check(isPlainObject(session), `${where} is not an object.`)
  check(isText(session.id), `${where} has no id.`)
  check(ISO_DATE.test(session.weekStart), `${where} has an invalid week start.`)
  check(ISO_DATE.test(session.weekEnd), `${where} has an invalid week end.`)
  check(
    SESSION_STATUS_VALUES.includes(session.status),
    `${where} has an unknown status.`,
  )
  check(PHASE_IDS.includes(session.currentPhase), `${where} is on an unknown phase.`)
  check(isText(session.startedAt), `${where} has no start date.`)
  check(isPlainObject(session.plan), `${where} has no plan.`)

  for (const [phaseId, ids] of Object.entries(session.plan)) {
    check(PHASE_IDS.includes(Number(phaseId)), `${where} plans an unknown phase.`)
    check(
      Array.isArray(ids) && ids.every(isText),
      `${where} has an invalid plan for phase ${phaseId}.`,
    )
  }
}

function checkSetting(setting, index) {
  check(
    isPlainObject(setting) && isText(setting.key),
    `Setting #${index + 1} has no key.`,
  )
}

/** Validates a list of records, including the uniqueness of their key. */
function checkRecords(records, name, checkRecord, keyField = 'id') {
  check(Array.isArray(records), `"${name}" must be a list.`)

  const seen = new Set()

  records.forEach((record, index) => {
    checkRecord(record, index)

    const key = record[keyField]
    check(!seen.has(key), `${name}: "${key}" appears more than once.`)
    seen.add(key)
  })
}

function checkReferences({ entries, reviews, reviewSessions }) {
  const entryIds = new Set(entries.map((entry) => entry.id))
  const sessionIds = new Set(reviewSessions.map((session) => session.id))

  const orphans = reviews.filter(
    (review) =>
      !entryIds.has(review.entryId) || !sessionIds.has(review.sessionId),
  )

  check(
    orphans.length === 0,
    `${orphans.length} review(s) refer to entries or sessions missing from this file.`,
  )
}

/** The object written to disk by the export button. */
export function buildBackup(tables) {
  return {
    app: DB_NAME,
    version: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    ...tables,
  }
}

/**
 * Turns the text of a chosen file into tables ready to restore, or throws an
 * Error whose message can be shown as-is to the user.
 */
export function parseBackup(text) {
  let data

  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON.')
  }

  check(isPlainObject(data), 'This file does not contain a backup.')
  check(
    data.app === DB_NAME,
    'This file was not exported by English Learning Tracker.',
  )
  check(
    Number.isInteger(data.version),
    'This backup does not state a format version.',
  )
  check(
    data.version <= SCHEMA_VERSION,
    `This backup comes from a newer version of the app (v${data.version}). Update the app before importing it.`,
  )

  const tables = {
    entries: data.entries,
    reviews: data.reviews,
    reviewSessions: data.reviewSessions,
    settings: data.settings ?? [],
  }

  checkRecords(tables.entries, 'entries', checkEntry)
  checkRecords(tables.reviews, 'reviews', checkReview)
  checkRecords(tables.reviewSessions, 'reviewSessions', checkSession)
  checkRecords(tables.settings, 'settings', checkSetting, 'key')
  checkReferences(tables)

  return tables
}

/** "4 entries, 12 reviews, 1 session" */
export function summarizeBackup({ entries, reviews, reviewSessions }) {
  const count = (items, singular, plural) =>
    `${items.length} ${items.length === 1 ? singular : plural}`

  return [
    count(entries, 'entry', 'entries'),
    count(reviews, 'review', 'reviews'),
    count(reviewSessions, 'session', 'sessions'),
  ].join(', ')
}
