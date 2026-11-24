import { liveQuery } from 'dexie'
import { db } from '../database/db.js'

/**
 * Observable of the two tables the Progress page reads: entry statuses for the
 * current picture, and reviews for the history.
 */
export function watchProgress() {
  return liveQuery(async () => {
    const [entries, reviews] = await Promise.all([
      db.entries.toArray(),
      db.reviews.toArray(),
    ])

    return { entries, reviews }
  })
}
