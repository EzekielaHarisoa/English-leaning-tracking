import { useEffect, useState } from 'react'
import {
  ensureWeeklySession,
  watchWeeklySession,
} from '../services/reviewService.js'

const INITIAL_STATE = {
  session: null,
  reviews: [],
  entries: [],
  isLoading: true,
  error: null,
}

/**
 * Subscribes to the current week's review session. The session is created on
 * first visit and then re-emitted by `liveQuery` on every answer, which is
 * what makes the review resumable: progress is derived from stored reviews.
 */
export function useReviewSession() {
  const [state, setState] = useState(INITIAL_STATE)

  useEffect(() => {
    let isActive = true

    ensureWeeklySession().catch((error) => {
      if (!isActive) return
      setState((current) => ({ ...current, isLoading: false, error }))
    })

    const subscription = watchWeeklySession().subscribe({
      next: ({ session, reviews, entries }) => {
        if (!isActive) return
        setState({ session, reviews, entries, isLoading: false, error: null })
      },
      error: (error) => {
        if (!isActive) return
        setState((current) => ({ ...current, isLoading: false, error }))
      },
    })

    return () => {
      isActive = false
      subscription.unsubscribe()
    }
  }, [])

  return state
}
