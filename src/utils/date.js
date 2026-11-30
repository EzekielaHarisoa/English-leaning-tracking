/**
 * Local-calendar date helpers. Weeks run Monday 00:00 → Sunday 23:59 and are
 * stored as `YYYY-MM-DD`, so a session belongs to the week the user lived in,
 * not to a UTC-shifted one.
 */

export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseISODate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(date, days) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  result.setDate(result.getDate() + days)
  return result
}

/** Monday 00:00 of the week containing `date`. */
export function getWeekStart(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const offset = (start.getDay() + 6) % 7 // Sunday (0) becomes 6
  start.setDate(start.getDate() - offset)
  return start
}

function formatShortDay(date) {
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

/** "Mon 24 Nov – Sun 30 Nov" */
export function formatWeekRange(weekStart, weekEnd) {
  return `${formatShortDay(parseISODate(weekStart))} – ${formatShortDay(parseISODate(weekEnd))}`
}

/** "Mon 23 Nov" from a stored `YYYY-MM-DD` date. */
export function formatDayLabel(value) {
  return formatShortDay(parseISODate(value))
}

/** "24 Nov 2026" from a stored `YYYY-MM-DD` date, in local time. */
export function formatISODate(value) {
  return parseISODate(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** "24 Nov 2026", for a stored ISO timestamp. */
export function formatStoredDate(value) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
