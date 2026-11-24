import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { ENTRY_TYPE_LABELS } from '../utils/labels.js'
import Button from './Button.jsx'
import StatusBadge from './StatusBadge.jsx'

function EntryCard({ entry, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold break-words text-slate-900">
              {entry.term}
            </h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {ENTRY_TYPE_LABELS[entry.type] ?? entry.type}
            </span>
            <StatusBadge status={entry.status} />
          </div>

          <p className="mt-1 text-sm text-slate-600">{entry.meaning}</p>

          {entry.translation && (
            <p className="mt-0.5 text-sm text-slate-500">{entry.translation}</p>
          )}

          {entry.example && (
            <p className="mt-2 border-l-2 border-slate-200 pl-3 text-sm text-slate-600 italic">
              {entry.example}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {isConfirmingDelete ? (
            <>
              <span className="text-xs text-slate-500">Delete?</span>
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
