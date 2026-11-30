import { BookOpen } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useEntries } from '../hooks/useEntries.js'
import {
  ENTRY_TYPES,
  ENTRY_TYPE_VALUES,
  MASTERY_STATUSES,
  MASTERY_STATUS_ORDER,
} from '../utils/constants.js'
import { countBy } from '../utils/counts.js'
import { formatStoredDate } from '../utils/date.js'
import { ENTRY_TYPE_LABELS } from '../utils/labels.js'

const LATEST_COUNT = 5

function Dashboard() {
  const navigate = useNavigate()
  const { entries, isLoading, error } = useEntries()

  const byType = useMemo(() => countBy(entries, 'type'), [entries])
  // The superseded "vocabulary" type only shows up when older entries use it.
  const typeRows = useMemo(
    () =>
      ENTRY_TYPE_VALUES.filter(
        (type) => type !== ENTRY_TYPES.VOCABULARY || (byType[type] ?? 0) > 0,
      ),
    [byType],
  )
  const byStatus = useMemo(() => countBy(entries, 'status'), [entries])
  // `useEntries` already emits newest first.
  const latest = entries.slice(0, LATEST_COUNT)
  const masteredCount = byStatus[MASTERY_STATUSES.MASTERED] ?? 0

  return (
    <section className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={
          entries.length === 0
            ? 'Start by adding the words and structures you want to remember.'
            : `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} in your library, ${masteredCount} mastered.`
        }
      />

      {isLoading && <p className="text-sm text-muted">Loading…</p>}

      {error && (
        <p role="alert" className="text-sm font-medium text-flare">
          Your library could not be loaded: {error.message}
        </p>
      )}

      {!isLoading && !error && entries.length === 0 && (
        <EmptyState
          icon={BookOpen}
          title="Nothing recorded yet"
          description="Add your first word, idiom, phrasal verb or grammar point and the dashboard will start tracking it."
          action={
            <Button onClick={() => navigate('/library')}>Add your first entry</Button>
          }
        />
      )}

      {entries.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card title="By category" description="What you are learning.">
              <ul className="grid gap-2">
                {typeRows.map((type) => (
                  <li
                    key={type}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-bold text-ink">
                      {ENTRY_TYPE_LABELS[type]}
                    </span>
                    <span className="font-black text-ink">
                      {byType[type] ?? 0}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card title="By mastery" description="How well you know them.">
              <ul className="grid gap-2">
                {MASTERY_STATUS_ORDER.map((status) => (
                  <li
                    key={status}
                    className="flex items-center justify-between text-sm"
                  >
                    <StatusBadge status={status} />
                    <span className="font-black text-ink">
                      {byStatus[status] ?? 0}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card
            title="Latest entries"
            description={`The ${latest.length} most recently added.`}
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/library')}
              >
                Open Library
              </Button>
            }
          >
            <ul className="divide-y divide-ink/10">
              {latest.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 first:pt-0 last:pb-0"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-bold text-ink">
                    {entry.term}
                  </span>
                  <span className="rounded-full border border-ink/25 px-2 py-0.5 text-[10px] font-bold tracking-wide text-muted uppercase">
                    {ENTRY_TYPE_LABELS[entry.type] ?? entry.type}
                  </span>
                  <StatusBadge status={entry.status} />
                  <span className="text-xs text-muted">
                    {formatStoredDate(entry.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </>
      )}
    </section>
  )
}

export default Dashboard
