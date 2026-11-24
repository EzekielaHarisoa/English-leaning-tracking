import { useEffect, useState } from 'react'
import { watchEntries } from '../services/entryService.js'

/**
 * Subscribes to the entries table. `liveQuery` re-emits on every write, so
 * the UI never needs to refetch manually after create/update/delete.
 */
export function useEntries() {
  const [entries, setEntries] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const subscription = watchEntries().subscribe({
      next: (rows) => {
        setEntries(rows)
        setIsLoading(false)
      },
      error: (dbError) => {
        setError(dbError)
        setIsLoading(false)
      },
    })

    return () => subscription.unsubscribe()
  }, [])

  return { entries, isLoading, error }
}
