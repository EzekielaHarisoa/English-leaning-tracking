import { REVIEW_MODES } from './constants.js'

export const WARMUP_PHASE = 1
export const RECALL_PHASE = 2
export const PRODUCTION_PHASE = 3
export const MAINTENANCE_PHASE = 4
export const FIXES_PHASE = 5
export const SUMMARY_PHASE = 6

/**
 * The six phases of a weekly session. Phase content is fixed, while the items
 * of each phase are planned when the session starts (see reviewService).
 */
export const REVIEW_PHASES = Object.freeze([
  {
    id: WARMUP_PHASE,
    title: 'Warm-up',
    description: 'Recognise each item among similar terms.',
    mode: REVIEW_MODES.MULTIPLE_CHOICE,
  },
  {
    id: RECALL_PHASE,
    title: 'Recall',
    description: 'Type the term from its meaning, without hints.',
    mode: REVIEW_MODES.STRUCTURED,
  },
  {
    id: PRODUCTION_PHASE,
    title: 'Production',
    description: 'Write your own sentence, then judge it honestly.',
    mode: REVIEW_MODES.FREE,
  },
  {
    id: MAINTENANCE_PHASE,
    title: 'Maintenance',
    description: 'Re-check the items you had already mastered.',
    mode: REVIEW_MODES.STRUCTURED,
  },
  {
    id: FIXES_PHASE,
    title: 'Fix mistakes',
    description: 'Retry everything you missed in this session.',
    mode: REVIEW_MODES.STRUCTURED,
  },
  {
    id: SUMMARY_PHASE,
    title: 'Summary',
    description: 'See what changed and close the week.',
    mode: null,
  },
])

export function getPhase(id) {
  return REVIEW_PHASES.find((phase) => phase.id === id) ?? REVIEW_PHASES[0]
}
