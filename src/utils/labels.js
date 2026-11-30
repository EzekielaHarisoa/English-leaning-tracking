import { ENTRY_TYPES, MASTERY_STATUSES } from './constants.js'

/** Display names. Stored values never change when a label is reworded. */
export const ENTRY_TYPE_LABELS = Object.freeze({
  [ENTRY_TYPES.NOUN]: 'Noun',
  [ENTRY_TYPES.VERB]: 'Verb',
  [ENTRY_TYPES.ADJECTIVE]: 'Adjective',
  [ENTRY_TYPES.ADVERB]: 'Adverb',
  [ENTRY_TYPES.PRONOUN]: 'Pronoun',
  [ENTRY_TYPES.PREPOSITION]: 'Preposition',
  [ENTRY_TYPES.CONJUNCTION]: 'Conjunction',
  [ENTRY_TYPES.INTERJECTION]: 'Interjection',
  [ENTRY_TYPES.DETERMINER]: 'Determiner',
  [ENTRY_TYPES.EXPRESSION]: 'Expression',
  [ENTRY_TYPES.IDIOM]: 'Idiom',
  [ENTRY_TYPES.PHRASAL_VERB]: 'Phrasal verb',
  [ENTRY_TYPES.GRAMMAR]: 'Grammar',
  // Legacy type, still readable in existing entries and backups.
  [ENTRY_TYPES.VOCABULARY]: 'Vocabulary',
})

/** Grammatical classes offered by the optional Category field. */
export const ENTRY_CATEGORY_LABELS = Object.freeze({
  noun: 'Noun',
  verb: 'Verb',
  adjective: 'Adjective',
  adverb: 'Adverb',
  expression: 'Expression',
  idiom: 'Idiom',
  phrase: 'Phrase',
  preposition: 'Preposition',
  conjunction: 'Conjunction',
  pronoun: 'Pronoun',
  other: 'Other',
})

/** What the "term" field is called for each category. */
export const ENTRY_TYPE_TERM_LABELS = Object.freeze({
  [ENTRY_TYPES.NOUN]: 'Word or expression',
  [ENTRY_TYPES.VERB]: 'Word or expression',
  [ENTRY_TYPES.ADJECTIVE]: 'Word or expression',
  [ENTRY_TYPES.ADVERB]: 'Word or expression',
  [ENTRY_TYPES.PRONOUN]: 'Word or expression',
  [ENTRY_TYPES.PREPOSITION]: 'Word or expression',
  [ENTRY_TYPES.CONJUNCTION]: 'Word or expression',
  [ENTRY_TYPES.INTERJECTION]: 'Word or expression',
  [ENTRY_TYPES.DETERMINER]: 'Word or expression',
  [ENTRY_TYPES.EXPRESSION]: 'Expression',
  [ENTRY_TYPES.IDIOM]: 'Idiom',
  [ENTRY_TYPES.PHRASAL_VERB]: 'Phrasal verb',
  [ENTRY_TYPES.GRAMMAR]: 'Grammar point',
  [ENTRY_TYPES.VOCABULARY]: 'Word or expression',
})

export const MASTERY_STATUS_LABELS = Object.freeze({
  [MASTERY_STATUSES.NEW]: 'New',
  [MASTERY_STATUSES.LEARNING]: 'Learning',
  [MASTERY_STATUSES.NEEDS_PRACTICE]: 'Needs Practice',
  [MASTERY_STATUSES.MASTERED]: 'Mastered',
})
