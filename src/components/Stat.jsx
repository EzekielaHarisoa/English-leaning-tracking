/** A number with a caption, used by result summaries and progress figures. */
function Stat({ label, value }) {
  return (
    <div className="rounded-xl border-2 border-ink bg-card px-3 py-2">
      <dt className="text-[10px] font-black tracking-[0.14em] text-muted uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-2xl leading-none font-black text-ink">{value}</dd>
    </div>
  )
}

export default Stat
