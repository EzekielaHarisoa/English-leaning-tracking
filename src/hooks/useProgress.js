import { useEffect, useState } from 'react'
import { watchProgress } from '../services/progressService.js'

const INITIAL_STATE = { entries: [], reviews: [], isLoading: true, error: null }

/** Subscribes to the entries and reviews the Progress page aggregates. */
export function useProgress() {
  const [state, setState] = useState(INITIAL_STATE)

  useEffect(() => {
    const subscription = watchProgress().subscribe({
      next: ({ entries, reviews }) => {
        setState({ entries, reviews, isLoading: false, error: null })
      },
      error: (error) => {
        setState((current) => ({ ...current, isLoading: false, error }))
      },
    })

    return () => subscription.unsubscribe()
  }, [])

  return state
}
