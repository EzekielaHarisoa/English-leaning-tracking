import { Check } from 'lucide-react'
import { REVIEW_PHASES } from '../utils/reviewPhases.js'

const TONES = {
  current: {
    wrapper: 'border-bbc-black bg-bbc-black text-white',
    badge: 'bg-white/20',
  },
  done: {
    wrapper: 'border-bbc-border bg-bbc-grey text-bbc-black',
    badge: 'bg-white',
  },
  upcoming: {
    wrapper: 'border-bbc-border bg-white text-bbc-muted',
    badge: 'bg-bbc-grey',
  },
}

/** Six phases, current one highlighted, earlier ones marked as done. */
function PhaseStepper({ currentPhase }) {
  return (
    <ol className="flex gap-1 overflow-x-auto pb-1" aria-label="Review phases">
      {REVIEW_PHASES.map((phase) => {
        const isDone = phase.id < currentPhase
        const isCurrent = phase.id === currentPhase
        const tone = TONES[isCurrent ? 'current' : isDone ? 'done' : 'upcoming']

        return (
          <li key={phase.id} className="min-w-28 flex-1">
            <div
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-2 border px-2 py-2 text-[10px] font-bold tracking-wide uppercase ${tone.wrapper}`}
            >
              <span
                className={`flex size-5 shrink-0 items-center justify-center text-[10px] ${tone.badge}`}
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
