import { TrendingUp } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StackedBar from '../components/StackedBar.jsx'
import Stat from '../components/Stat.jsx'
import { STATUS_DOT_CLASSES } from '../components/statusStyles.js'
import { useProgress } from '../hooks/useProgress.js'
import { MASTERY_STATUS_ORDER } from '../utils/constants.js'
import { formatDayLabel } from '../utils/date.js'
import { ENTRY_TYPE_LABELS, MASTERY_STATUS_LABELS } from '../utils/labels.js'
import {
  categoryMastery,
  masteryProfile,
  reviewSummary,
  weeklyActivity,
} from '../utils/progress.js'

/** Bar segments, without their values: those come from the row being drawn. */
const MASTERY_SEGMENTS = MASTERY_STATUS_ORDER.map((status) => ({
  key: status,
  className: STATUS_DOT_CLASSES[status],
  label: MASTERY_STATUS_LABELS[status],
}))

const OUTCOME_SEGMENTS = [
  { key: 'correct', className: 'bg-emerald-500', label: 'Correct' },
  { key: 'partial', className: 'bg-amber-500', label: 'Partial' },
  { key: 'incorrect', className: 'bg-red-500', label: 'Incorrect' },
]

function segmentsFor(definitions, values) {
  return definitions.map((definition) => ({
    ...definition,
    value: values[definition.key] ?? 0,
  }))
}

function weekDetail(week) {
  if (week.total === 0) return 'No answers'

  const answers = `${week.total} ${week.total === 1 ? 'answer' : 'answers'} · ${week.accuracy}% correct`
  return week.mastered > 0 ? `${answers} · ${week.mastered} mastered` : answers
}

function Legend({ items }) {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-bbc-muted">
      {items.map(({ key, className, label }) => (
        <span key={key} className="inline-flex items-center gap-1.5">
          <span className={`size-2 rounded-full ${className}`} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  )
}

/** One labelled bar: caption and detail, then the bar itself. */
function BarRow({ label, detail, segments, total }) {
  return (
    <div className="grid gap-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
        <span className="font-bold text-bbc-black">{label}</span>
        <span className="text-xs text-bbc-muted">{detail}</span>
      </div>
      <StackedBar segments={segments} total={total} />
    </div>
  )
}

function Progress() {
  const navigate = useNavigate()
  const { entries, reviews, isLoading, error } = useProgress()

  const categories = useMemo(() => categoryMastery(entries), [entries])
  const mastery = useMemo(() => masteryProfile(entries), [entries])
  const answers = useMemo(() => reviewSummary(reviews), [reviews])
  const weeks = useMemo(() => weeklyActivity(reviews), [reviews])

  const isEmpty = entries.length === 0 && reviews.length === 0

  return (
    <section className="space-y-6">
      <PageHeader
        title="Progress"
        description="Where your library is today, and how your answers have gone over the last weeks."
      />

      {isLoading && <p className="text-sm text-bbc-muted">Loading…</p>}

      {error && (
        <p role="alert" className="text-sm font-medium text-bbc-red">
          Your progress could not be loaded: {error.message}
        </p>
      )}

      {!isLoading && !error && isEmpty && (
        <EmptyState
          icon={TrendingUp}
          title="No progress to show yet"
          description="Add entries to the Library and complete a weekly review: mastery and accuracy will be charted here."
          action={
            <Button onClick={() => navigate('/library')}>Go to the Library</Button>
          }
        />
      )}

      {!isEmpty && (
        <>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Entries" value={entries.length} />
            <Stat label="Mastered" value={`${mastery.masteredShare}%`} />
            <Stat label="Answers" value={answers.total} />
            <Stat label="Accuracy" value={`${answers.accuracy}%`} />
          </dl>

          <Card
            title="Mastery by category"
            description="How each category is spread across the four levels."
          >
            {entries.length === 0 ? (
              <p className="text-sm text-bbc-muted">
                The library is empty, so there is nothing to chart yet.
              </p>
            ) : (
              <div className="grid gap-4">
                <Legend items={MASTERY_SEGMENTS} />

                {categories.map((category) => (
                  <BarRow
                    key={category.type}
                    label={ENTRY_TYPE_LABELS[category.type]}
                    detail={
                      category.total === 0
                        ? 'No entries'
                        : `${category.mastered}/${category.total} mastered`
                    }
                    segments={segmentsFor(MASTERY_SEGMENTS, category.counts)}
                    total={category.total}
                  />
                ))}
              </div>
            )}
          </Card>

          <Card
            title="Last 6 weeks"
            description="Answers recorded in each weekly review, by outcome."
          >
            {answers.total === 0 ? (
              <p className="text-sm text-bbc-muted">
                No answers recorded yet. Finish a weekly review and its results
                will show up here.
              </p>
            ) : (
              <div className="grid gap-4">
                <Legend items={OUTCOME_SEGMENTS} />

                {weeks.map((week) => (
                  <BarRow
                    key={week.weekStart}
                    label={formatDayLabel(week.weekStart)}
                    detail={weekDetail(week)}
                    segments={segmentsFor(OUTCOME_SEGMENTS, week)}
                    total={week.total}
                  />
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </section>
  )
}

export default Progress
