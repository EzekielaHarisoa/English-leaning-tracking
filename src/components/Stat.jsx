/** A number with a caption, used by result summaries and progress figures. */
function Stat({ label, value }) {
  return (
    <div className="border border-bbc-border border-t-2 border-t-bbc-black bg-white px-3 py-2">
      <dt className="text-[10px] font-bold tracking-wide text-bbc-muted uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-2xl leading-none font-extrabold text-bbc-black">
        {value}
      </dd>
    </div>
  )
}

export default Stat
