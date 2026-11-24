import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { ENTRY_TYPE_LABELS } from '../utils/labels.js'
import Button from './Button.jsx'
import StatusBadge from './StatusBadge.jsx'

function EntryCard({ entry, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  return (
    <li className="border border-bbc-border border-l-4 border-l-bbc-black bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-base leading-tight font-extrabold break-words text-bbc-black">
              {entry.term}
            </h3>
            <StatusBadge status={entry.status} />
          </div>

          <p className="mt-1 text-[10px] font-bold tracking-wide text-bbc-red uppercase">
            {ENTRY_TYPE_LABELS[entry.type] ?? entry.type}
          </p>

          <p className="mt-1.5 text-sm text-slate-700">{entry.meaning}</p>

          {entry.translation && (
            <p className="mt-0.5 text-sm text-bbc-muted">{entry.translation}</p>
          )}

          {entry.example && (
            <p className="mt-2 border-l-2 border-bbc-red pl-3 text-sm text-slate-700 italic">
              {entry.example}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {isConfirmingDelete ? (
            <>
              <span className="text-xs font-bold text-bbc-black">Delete?</span>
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
    </li>
  )
}

export default EntryCard
