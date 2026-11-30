import Dexie from 'dexie'
import { DB_NAME } from '../utils/constants.js'

/**
 * IndexedDB schema, version 1.
 *
 * entries        one row per learning item
 *                { id, type, term, meaning, translation?, example?, notes?, status,
 *                  category?, synonyms?, antonyms?, date?, baseVerb?, separable?,
 *                  form?, createdAt, updatedAt }
 * reviews        one immutable row per answered question (revision history)
 *                { id, entryId, sessionId, reviewedAt, weekStart, phase, mode,
 *                  prompt, expected?, answer, outcome, selfRating?, statusBefore, statusAfter }
 * reviewSessions one resumable weekly session, unique per week start
 *                { id, weekStart, weekEnd, status, currentPhase, plan, startedAt, completedAt? }
 * settings       key/value application state
 *                { key, value, updatedAt }
 *
 * No business logic lives here: no writes, no computed status, no cascade.
 * Deleting an entry and its reviews is done as a single transaction by the
 * service layer, which is the only layer allowed to mutate data.
 *
 * Any schema change adds a new db.version(n).stores({...}) block below;
 * never edit the existing one.
 */
export const db = new Dexie(DB_NAME)

db.version(1).stores({
  entries:
    'id, type, status, term, createdAt, updatedAt, [type+status], [type+createdAt], [status+updatedAt]',
  reviews:
    'id, entryId, sessionId, reviewedAt, weekStart, phase, [entryId+reviewedAt], [sessionId+phase]',
  reviewSessions: 'id, &weekStart, status, [status+weekStart]',
  settings: 'key',
})

export default db
