import { ENTRY_TYPES } from './constants.js'

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

const OPTIONAL_TEXT_FIELDS = [
  'translation',
  'synonyms',
  'antonyms',
  'example',
  'notes',
]

/**
 * The examples of one entry, one per line: blank lines are dropped so the card
 * can print each example on its own line, however the user spaced them.
 */
export function splitExampleLines(value) {
  return (value ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

/**
 * Pure validation for the entry form. Returns a map of field => message.
 * Only `term` and `meaning` are mandatory: an example is helpful, not required.
 */
export function validateEntryDraft(draft) {
  const errors = {}

  if (!draft.term?.trim()) {
    errors.term = 'Please enter a word or phrase.'
  }

  if (!draft.meaning?.trim()) {
    errors.meaning =
      draft.type === ENTRY_TYPES.GRAMMAR
        ? 'Please add a short explanation.'
        : 'Please enter a meaning.'
  }

  if (!ISO_DATE.test(draft.date ?? '')) {
    errors.date = 'Please choose a date.'
  }

  return errors
}

/**
 * Builds the record written to IndexedDB: trimmed strings, optional fields
 * dropped when empty, and no field that belongs to another category.
 */
export function normalizeEntryDraft(draft) {
  const entry = {
    type: draft.type,
    term: draft.term.trim(),
    meaning: draft.meaning.trim(),
  }

  if (draft.date) entry.date = draft.date

  for (const field of OPTIONAL_TEXT_FIELDS) {
    const value = draft[field]?.trim()
    if (!value) continue
    entry[field] =
      field === 'example' ? splitExampleLines(value).join('\n') : value
  }

  if (draft.category && draft.type !== ENTRY_TYPES.GRAMMAR) {
    entry.category = draft.category
  }

  if (draft.type === ENTRY_TYPES.PHRASAL_VERB) {
    if (draft.baseVerb?.trim()) entry.baseVerb = draft.baseVerb.trim()
    entry.separable = Boolean(draft.separable)
  }

  if (draft.type === ENTRY_TYPES.GRAMMAR && draft.form?.trim()) {
    entry.form = draft.form.trim()
  }

  return entry
}
