import { liveQuery } from 'dexie'
import { db } from '../database/db.js'
import { MASTERY_STATUSES } from '../utils/constants.js'

function now() {
  return new Date().toISOString()
}

function assertValid(entry) {
  if (!entry?.term || !entry?.meaning) {
    throw new Error('An entry requires both a term and a meaning.')
  }
}

/**
 * Observable of every entry, newest first. The query lives here so the React
 * layer never imports Dexie: hooks only subscribe to what the service exposes.
 */
export function watchEntries() {
  return liveQuery(() => db.entries.orderBy('createdAt').reverse().toArray())
}

export async function createEntry(input) {
  assertValid(input)
  const timestamp = now()
  const entry = {
    ...input,
    id: crypto.randomUUID(),
    status: MASTERY_STATUSES.NEW,
    createdAt: timestamp,
    updatedAt: timestamp,
  }

  await db.entries.add(entry)
  return entry
}

export async function updateEntry(id, changes) {
  assertValid(changes)

  await db.entries.update(id, { ...changes, updatedAt: now() })
  return db.entries.get(id)
}

/**
 * Hard delete, with its revision history, in a single transaction so an
 * entry can never be left behind with orphaned reviews.
 */
export async function deleteEntry(id) {
  await db.transaction('rw', db.entries, db.reviews, async () => {
    await db.reviews.where('entryId').equals(id).delete()
    await db.entries.delete(id)
  })
}
