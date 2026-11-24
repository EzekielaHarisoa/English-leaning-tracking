import { BookOpen, Plus, SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import EntryCard from '../components/EntryCard.jsx'
import EntryForm from '../components/EntryForm.jsx'
import Field from '../components/Field.jsx'
import { useEntries } from '../hooks/useEntries.js'
import {
  createEntry,
  deleteEntry,
  updateEntry,
} from '../services/entryService.js'
import { ENTRY_TYPE_VALUES, MASTERY_STATUS_VALUES } from '../utils/constants.js'
import {
  ENTRY_TYPE_LABELS,
  MASTERY_STATUS_LABELS,
} from '../utils/labels.js'

function matchesSearch(entry, query) {
  if (!query) return true

  return [entry.term, entry.meaning, entry.translation, entry.example].some(
    (value) => value?.toLowerCase().includes(query),
  )
}

function Library() {
  const { entries, isLoading, error } = useEntries()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editingEntry, setEditingEntry] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [actionError, setActionError] = useState(null)

  const visibleEntries = useMemo(() => {
    const query = search.trim().toLowerCase()

    return entries.filter(
      (entry) =>
        (typeFilter === 'all' || entry.type === typeFilter) &&
        (statusFilter === 'all' || entry.status === statusFilter) &&
        matchesSearch(entry, query),
    )
  }, [entries, search, typeFilter, statusFilter])

  function openCreate() {
    setEditingEntry(null)
    setIsFormOpen(true)
    setActionError(null)
  }

  function openEdit(entry) {
    setEditingEntry(entry)
    setIsFormOpen(true)
    setActionError(null)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingEntry(null)
  }

  async function handleSubmit(values) {
    if (editingEntry) {
      await updateEntry(editingEntry.id, values)
    } else {
      await createEntry(values)
    }

    closeForm()
  }

  async function handleDelete(entry) {
    setActionError(null)
    try {
      await deleteEntry(entry.id)
      if (editingEntry?.id === entry.id) closeForm()
    } catch (deleteError) {
      setActionError(deleteError.message)
    }
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Library</h2>
          <p className="mt-1 text-sm text-slate-500">
            Everything you have recorded, newest first.
          </p>
        </div>

        {!isFormOpen && (
          <Button onClick={openCreate}>
            <Plus size={16} aria-hidden="true" />
            Add entry
          </Button>
        )}
      </header>

      {isFormOpen && (
        <Card
          title={editingEntry ? 'Edit entry' : 'New entry'}
          description="Only the word and its meaning are required."
        >
          <EntryForm
            key={editingEntry?.id ?? 'new'}
            initialEntry={editingEntry}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Card>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <Field
          id="library-search"
          label="Search"
          placeholder="Word, meaning, example…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Field
          id="library-type"
          label="Category"
          as="select"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All categories</option>
          {ENTRY_TYPE_VALUES.map((type) => (
            <option key={type} value={type}>
              {ENTRY_TYPE_LABELS[type]}
            </option>
          ))}
        </Field>

        <Field
          id="library-status"
          label="Mastery"
          as="select"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All statuses</option>
          {MASTERY_STATUS_VALUES.map((status) => (
            <option key={status} value={status}>
              {MASTERY_STATUS_LABELS[status]}
            </option>
          ))}
        </Field>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          Your entries could not be loaded: {error.message}
        </p>
      )}

      {actionError && (
        <p role="alert" className="text-sm text-red-600">
          {actionError}
        </p>
      )}

      {isLoading && <p className="text-sm text-slate-500">Loading…</p>}

      {!isLoading && entries.length === 0 && !isFormOpen && (
        <EmptyState
          icon={BookOpen}
          title="No entries yet"
          description="Add the first word, idiom, phrasal verb or grammar point you want to remember."
          action={<Button onClick={openCreate}>Add your first entry</Button>}
        />
      )}

      {!isLoading && entries.length > 0 && visibleEntries.length === 0 && (
        <EmptyState
          icon={SearchX}
          title="No matching entries"
          description="Try a different search or clear the filters."
        />
      )}

      {!isLoading && visibleEntries.length > 0 && (
        <>
          <p className="text-xs text-slate-500">
            {visibleEntries.length}{' '}
            {visibleEntries.length === 1 ? 'entry' : 'entries'}
          </p>
          <ul className="grid gap-3">
            {visibleEntries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default Library
