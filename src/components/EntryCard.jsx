import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { formatISODate } from '../utils/date.js'
import { ENTRY_CATEGORY_LABELS, ENTRY_TYPE_LABELS } from '../utils/labels.js'
import { splitExampleLines } from '../utils/validation.js'
import Button from './Button.jsx'
import Sparkle from './Sparkle.jsx'
import StatusBadge from './StatusBadge.jsx'

function EntryCard({ entry, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const categoryLabel = entry.category
    ? (ENTRY_CATEGORY_LABELS[entry.category] ?? entry.category)
    : null
  // Entries recorded before the date field existed fall back to their creation
  // day, so every card shows a date.
  const entryDate = entry.date ?? entry.createdAt.slice(0, 10)
  const examples = splitExampleLines(entry.example)

  return (
    <li className="relative rounded-2xl border-2 border-ink bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex rounded-full border-2 border-ink bg-pink px-2.5 py-0.5 text-[10px] font-black tracking-[0.14em] text-ink uppercase">
              {ENTRY_TYPE_LABELS[entry.type] ?? entry.type}
            </span>
            {categoryLabel && (
              <span className="inline-flex rounded-full border border-ink/25 px-2 py-0.5 text-[10px] font-bold tracking-wide text-muted uppercase">
                {categoryLabel}
              </span>
            )}
            <StatusBadge status={entry.status} />
            <time
              dateTime={entryDate}
              className="text-[10px] font-bold tracking-[0.12em] text-muted uppercase"
            >
              {formatISODate(entryDate)}
            </time>
          </div>

          <h3 className="mt-3 inline-block max-w-full rounded-lg border-2 border-ink bg-card px-3 py-1 text-xl leading-tight font-black break-words text-ink">
            {entry.term}
          </h3>

          <p className="mt-2 text-sm text-ink/80">{entry.meaning}</p>

          {entry.translation && (
            <p className="mt-1.5 inline-flex rounded-full border border-ink/20 bg-paper px-3 py-0.5 text-xs font-bold text-flare">
              {entry.translation}
            </p>
          )}

          {entry.synonyms && (
            <p className="mt-1.5 text-xs text-ink/80">
              <span className="font-black tracking-[0.12em] text-muted uppercase">
                Syn.
              </span>{' '}
              <span className="font-bold">{entry.synonyms}</span>
            </p>
          )}

          {entry.antonyms && (
            <p className="mt-0.5 text-xs text-ink/80">
              <span className="font-black tracking-[0.12em] text-muted uppercase">
                Ant.
              </span>{' '}
              <span className="font-bold">{entry.antonyms}</span>
            </p>
          )}

          {examples.length > 0 && (
            <div className="mt-2 border-l-2 border-flare pl-3 text-sm text-muted italic">
              {examples.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {isConfirmingDelete ? (
            <>
              <span className="text-xs font-bold text-ink">Delete?</span>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  setIsConfirmingDelete(false)
                  onDelete(entry)
                }}
              >
                Yes
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsConfirmingDelete(false)}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(entry)}
                aria-label={`Edit ${entry.term}`}
              >
                <Pencil size={14} aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsConfirmingDelete(true)}
                aria-label={`Delete ${entry.term}`}
              >
                <Trash2 size={14} aria-hidden="true" />
              </Button>
            </>
          )}
        </div>
      </div>

      <Sparkle
        size={16}
        className="pointer-events-none absolute -top-2 -right-2 text-pink"
      />
    </li>
  )
}

export default EntryCard
