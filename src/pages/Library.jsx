import { BookOpen, Plus, SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import EntryCard from '../components/EntryCard.jsx'
import EntryForm from '../components/EntryForm.jsx'
import Field from '../components/Field.jsx'
import Modal from '../components/Modal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useEntries } from '../hooks/useEntries.js'
import {
  createEntry,
  deleteEntry,
  updateEntry,
} from '../services/entryService.js'
import { ENTRY_TYPE_OPTIONS, MASTERY_STATUS_VALUES } from '../utils/constants.js'
import {
  ENTRY_TYPE_LABELS,
  MASTERY_STATUS_LABELS,
} from '../utils/labels.js'

function matchesSearch(entry, query) {
  if (!query) return true

  return [
    entry.term,
    entry.meaning,
    entry.translation,
    entry.synonyms,
    entry.antonyms,
    entry.example,
  ].some(
    (value) => value?.toLowerCase().includes(query),
  )
}

function Library() {
  const { entries, isLoading, error } = useEntries()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [editingEntry, setEditingEntry] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [actionError, setActionError] = useState(null)

  const visibleEntries = useMemo(() => {
    const query = search.trim().toLowerCase()

    return entries.filter((entry) => {
      const entryDate = entry.date ?? entry.createdAt.slice(0, 10)

      return (
        (typeFilter === 'all' || entry.type === typeFilter) &&
        (statusFilter === 'all' || entry.status === statusFilter) &&
        (!fromDate || entryDate >= fromDate) &&
        (!toDate || entryDate <= toDate) &&
        matchesSearch(entry, query)
      )
    })
  }, [entries, search, typeFilter, statusFilter, fromDate, toDate])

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
      <PageHeader
        title="Library"
        description="Everything you have recorded, newest first."
        action={
          <Button onClick={openCreate}>
            <Plus size={16} aria-hidden="true" />
            Add entry
          </Button>
        }
      />

      {isFormOpen && (
        <Modal
          title={editingEntry ? 'Edit entry' : 'New entry'}
          description="Only the word and its meaning are required."
          onClose={closeForm}
        >
          <EntryForm
            key={editingEntry?.id ?? 'new'}
            initialEntry={editingEntry}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Modal>
      )}

      <div className="grid gap-3">
        <Field
          id="library-search"
          label="Search"
          placeholder="Word, meaning, example…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            id="library-type"
            label="Type"
            as="select"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="all">All types</option>
            {ENTRY_TYPE_OPTIONS.map((type) => (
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

          <Field
            id="library-from"
            label="From"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => setFromDate(event.target.value)}
          />

          <Field
            id="library-to"
            label="To"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => setToDate(event.target.value)}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-flare">
          Your entries could not be loaded: {error.message}
        </p>
      )}

      {actionError && (
        <p role="alert" className="text-sm font-medium text-flare">
          {actionError}
        </p>
      )}

      {isLoading && <p className="text-sm text-muted">Loading…</p>}

      {!isLoading && entries.length === 0 && (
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
          <p className="text-[10px] font-black tracking-[0.16em] text-muted uppercase">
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
