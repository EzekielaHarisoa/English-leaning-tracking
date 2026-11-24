import { db } from '../database/db.js'
import { buildBackup } from '../utils/backup.js'

/**
 * Snapshot of every table, as the JSON file the user downloads. The reads
 * share one transaction so the file cannot be torn in half by a write that
 * happens during the export.
 */
export async function createBackup() {
  const tables = await db.transaction(
    'r',
    db.entries,
    db.reviews,
    db.reviewSessions,
    db.settings,
    async () => {
      const [entries, reviews, reviewSessions, settings] = await Promise.all([
        db.entries.toArray(),
        db.reviews.toArray(),
        db.reviewSessions.toArray(),
        db.settings.toArray(),
      ])

      return { entries, reviews, reviewSessions, settings }
    },
  )

  return buildBackup(tables)
}

/**
 * Replaces the local database with an already validated backup. Clearing and
 * refilling share one transaction, so a failed import leaves the previous
 * data untouched.
 */
export async function restoreBackup({ entries, reviews, reviewSessions, settings }) {
  await db.transaction(
    'rw',
    db.entries,
    db.reviews,
    db.reviewSessions,
    db.settings,
    async () => {
      await Promise.all([
        db.entries.clear(),
        db.reviews.clear(),
        db.reviewSessions.clear(),
        db.settings.clear(),
      ])

      await Promise.all([
        db.entries.bulkAdd(entries),
        db.reviews.bulkAdd(reviews),
        db.reviewSessions.bulkAdd(reviewSessions),
        db.settings.bulkAdd(settings),
      ])
    },
  )
}
