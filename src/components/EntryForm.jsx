import { useState } from 'react'
import {
  ENTRY_TYPES,
  ENTRY_TYPE_VALUES,
} from '../utils/constants.js'
import { ENTRY_TYPE_LABELS, ENTRY_TYPE_TERM_LABELS } from '../utils/labels.js'
import { normalizeEntryDraft, validateEntryDraft } from '../utils/validation.js'
import Button from './Button.jsx'
import Field from './Field.jsx'

const EMPTY_DRAFT = {
  type: ENTRY_TYPES.VOCABULARY,
  term: '',
  meaning: '',
  translation: '',
  example: '',
  notes: '',
  partOfSpeech: '',
  baseVerb: '',
  separable: false,
  form: '',
}

const PARTS_OF_SPEECH = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrase',
  'other',
]

/**
 * One form for all four categories: the type selector drives which extra
 * fields appear, while the shared fields stay in the same order.
 */
function EntryForm({ initialEntry = null, onSubmit, onCancel }) {
  const [draft, setDraft] = useState(() => ({ ...EMPTY_DRAFT, ...initialEntry }))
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
        label="Category"
        as="select"
        value={draft.type}
        onChange={handleChange('type')}
      >
        {ENTRY_TYPE_VALUES.map((type) => (
          <option key={type} value={type}>
            {ENTRY_TYPE_LABELS[type]}
          </option>
        ))}
      </Field>

      <Field
        id="entry-term"
        label={ENTRY_TYPE_TERM_LABELS[draft.type]}
        value={draft.term}
        onChange={handleChange('term')}
        error={errors.term}
        required
        autoFocus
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

      {draft.type === ENTRY_TYPES.VOCABULARY && (
        <Field
          id="entry-pos"
          label="Part of speech"
          as="select"
          value={draft.partOfSpeech}
          onChange={handleChange('partOfSpeech')}
        >
          <option value="">Not specified</option>
          {PARTS_OF_SPEECH.map((part) => (
            <option key={part} value={part}>
              {part[0].toUpperCase() + part.slice(1)}
            </option>
          ))}
        </Field>
      )}

      {draft.type === ENTRY_TYPES.PHRASAL_VERB && (
        <>
          <Field
            id="entry-base-verb"
            label="Base verb"
            hint="Used to group phrasal verbs by verb (e.g. give for “give up”)."
            value={draft.baseVerb}
            onChange={handleChange('baseVerb')}
          />

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={draft.separable}
              onChange={handleChange('separable')}
              className="size-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900/20"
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

      <Field
        id="entry-example"
        label="Example"
        as="textarea"
        rows={2}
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

      {submitError && (
        <p role="alert" className="text-sm text-red-600">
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
