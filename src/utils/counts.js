/** `{ value: count }` for one field across rows: the only aggregation the pages share. */
export function countBy(rows, field) {
  const counts = {}

  for (const row of rows) {
    counts[row[field]] = (counts[row[field]] ?? 0) + 1
  }

  return counts
}
