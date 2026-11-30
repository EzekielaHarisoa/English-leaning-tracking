import { Check } from 'lucide-react'
import { REVIEW_PHASES } from '../utils/reviewPhases.js'

const TONES = {
  current: {
    wrapper: 'border-ink bg-ink text-paper',
    badge: 'bg-white/20 text-paper',
  },
  done: {
    wrapper: 'border-ink/20 bg-pink-soft text-ink',
    badge: 'bg-card text-ink',
  },
  upcoming: {
    wrapper: 'border-ink/15 bg-card text-muted',
    badge: 'bg-pink-soft text-muted',
  },
}

/** Six phases, current one highlighted, earlier ones marked as done. */
function PhaseStepper({ currentPhase }) {
  return (
    <ol
      className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      aria-label="Review phases"
    >
      {REVIEW_PHASES.map((phase) => {
        const isDone = phase.id < currentPhase
        const isCurrent = phase.id === currentPhase
        const tone = TONES[isCurrent ? 'current' : isDone ? 'done' : 'upcoming']

        return (
          <li key={phase.id} className="min-w-28 flex-1">
            <div
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-[10px] font-bold tracking-wide uppercase ${tone.wrapper}`}
            >
              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] ${tone.badge}`}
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
