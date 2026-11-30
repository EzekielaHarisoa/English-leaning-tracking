import { useState } from 'react'
import {
  ENTRY_CATEGORY_VALUES,
  ENTRY_TYPES,
  ENTRY_TYPE_OPTIONS,
} from '../utils/constants.js'
import {
  ENTRY_CATEGORY_LABELS,
  ENTRY_TYPE_LABELS,
  ENTRY_TYPE_TERM_LABELS,
} from '../utils/labels.js'
import { toISODate } from '../utils/date.js'
import { normalizeEntryDraft, validateEntryDraft } from '../utils/validation.js'
import Button from './Button.jsx'
import Field from './Field.jsx'

function createEmptyDraft() {
  return {
    type: ENTRY_TYPES.NOUN,
    term: '',
    meaning: '',
    translation: '',
    example: '',
    notes: '',
    synonyms: '',
    antonyms: '',
    category: '',
    baseVerb: '',
    separable: false,
    form: '',
    date: toISODate(new Date()),
  }
}

/** Editing an older entry: it may predate the date field, so fall back to the
 * day it was created. */
function initialDraft(entry) {
  if (!entry) return createEmptyDraft()

  return {
    ...createEmptyDraft(),
    ...entry,
    date: entry.date ?? toISODate(new Date(entry.createdAt)),
  }
}

/**
 * One form for all four categories: the type selector drives which extra
 * fields appear, while the shared fields stay in the same order.
 */
function EntryForm({ initialEntry = null, onSubmit, onCancel }) {
  const [draft, setDraft] = useState(() => initialDraft(initialEntry))
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEditing = Boolean(initialEntry)

  function handleChange(field) {
    return (event) => {
      const { value, type } = event.target
      setDraft((current) => ({
        ...current,
        [field]: type === 'checkbox' ? event.target.checked : value,
      }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateEntryDraft(draft)
    setErrors(nextErrors)
    setSubmitError(null)

    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onSubmit(normalizeEntryDraft(draft))
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      <Field
        id="entry-type"
        label="Type"
        as="select"
        value={draft.type}
        onChange={handleChange('type')}
      >
        {ENTRY_TYPE_OPTIONS.map((type) => (
          <option key={type} value={type}>
            {ENTRY_TYPE_LABELS[type]}
          </option>
        ))}
      </Field>

      {draft.type !== ENTRY_TYPES.GRAMMAR && (
        <Field
          id="entry-category"
          label="Category"
          hint="Word class or expression type, e.g. adverb, phrasal verb."
          as="select"
          value={draft.category}
          onChange={handleChange('category')}
        >
          <option value="">Not specified</option>
          {ENTRY_CATEGORY_VALUES.map((category) => (
            <option key={category} value={category}>
              {ENTRY_CATEGORY_LABELS[category]}
            </option>
          ))}
        </Field>
      )}

      <Field
        id="entry-term"
        label={ENTRY_TYPE_TERM_LABELS[draft.type]}
        value={draft.term}
        onChange={handleChange('term')}
        error={errors.term}
        required
        data-autofocus
      />

      <Field
        id="entry-meaning"
        label={draft.type === ENTRY_TYPES.GRAMMAR ? 'Explanation' : 'Meaning'}
        as="textarea"
        rows={2}
        value={draft.meaning}
        onChange={handleChange('meaning')}
        error={errors.meaning}
        required
      />

      {draft.type === ENTRY_TYPES.PHRASAL_VERB && (
        <>
          <Field
            id="entry-base-verb"
            label="Base verb"
            hint="Used to group phrasal verbs by verb (e.g. give for “give up”)."
            value={draft.baseVerb}
            onChange={handleChange('baseVerb')}
          />

          <label className="flex items-center gap-2 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={draft.separable}
              onChange={handleChange('separable')}
              className="size-4 rounded border-ink/30 accent-ink"
            />
            Separable phrasal verb
          </label>
        </>
      )}

      {draft.type === ENTRY_TYPES.GRAMMAR && (
        <Field
          id="entry-form"
          label="Structure"
          hint="The pattern to remember, e.g. “have + past participle”."
          value={draft.form}
          onChange={handleChange('form')}
        />
      )}

      <Field
        id="entry-translation"
        label="Translation"
        value={draft.translation}
        onChange={handleChange('translation')}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="entry-synonyms"
          label="Synonyms"
          hint="Separate with commas, e.g. finally, at last."
          value={draft.synonyms}
          onChange={handleChange('synonyms')}
        />

        <Field
          id="entry-antonyms"
          label="Antonyms"
          hint="Separate with commas, e.g. initially, at first."
          value={draft.antonyms}
          onChange={handleChange('antonyms')}
        />
      </div>

      <Field
        id="entry-example"
        label="Examples"
        hint="One example per line."
        as="textarea"
        rows={3}
        value={draft.example}
        onChange={handleChange('example')}
      />

      <Field
        id="entry-notes"
        label="Notes"
        as="textarea"
        rows={2}
        value={draft.notes}
        onChange={handleChange('notes')}
      />

      <Field
        id="entry-date"
        label="Date"
        hint="The day you recorded it. Used to filter the library."
        type="date"
        value={draft.date}
        onChange={handleChange('date')}
        error={errors.date}
      />

      {submitError && (
        <p role="alert" className="text-sm font-medium text-flare">
          {submitError}
        </p>
      )}

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add entry'}
        </Button>
      </div>
    </form>
  )
}

export default EntryForm
