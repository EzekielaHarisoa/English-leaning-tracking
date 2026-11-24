import { ENTRY_TYPES } from './constants.js'

const OPTIONAL_TEXT_FIELDS = ['translation', 'example', 'notes']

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

  for (const field of OPTIONAL_TEXT_FIELDS) {
    const value = draft[field]?.trim()
    if (value) entry[field] = value
  }

  if (draft.type === ENTRY_TYPES.VOCABULARY && draft.partOfSpeech) {
    entry.partOfSpeech = draft.partOfSpeech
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
