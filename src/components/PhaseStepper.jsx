import { Check } from 'lucide-react'
import { REVIEW_PHASES } from '../utils/reviewPhases.js'

const TONES = {
  current: {
    wrapper: 'border-slate-900 bg-slate-900 text-white',
    badge: 'bg-white/15',
  },
  done: {
    wrapper: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-100',
  },
  upcoming: {
    wrapper: 'border-slate-200 bg-white text-slate-500',
    badge: 'bg-slate-100',
  },
}

/** Six phases, current one highlighted, earlier ones marked as done. */
function PhaseStepper({ currentPhase }) {
  return (
    <ol className="flex gap-2 overflow-x-auto pb-1" aria-label="Review phases">
      {REVIEW_PHASES.map((phase) => {
        const isDone = phase.id < currentPhase
        const isCurrent = phase.id === currentPhase
        const tone = TONES[isCurrent ? 'current' : isDone ? 'done' : 'upcoming']

        return (
          <li key={phase.id} className="min-w-28 flex-1">
            <div
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${tone.wrapper}`}
            >
              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] ${tone.badge}`}
              >
                {isDone ? <Check size={12} aria-hidden="true" /> : phase.id}
              </span>
              <span className="truncate">{phase.title}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default PhaseStepper
