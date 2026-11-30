/** The little spiky star that sits in the corner of a study card. */
function Sparkle({ size = 20, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 1.5l2.1 5.1 4.6-3-3 4.6 5.2 2.1-5.2 2.1 3 4.6-4.6-3L12 22.5l-2.1-5.1-4.6 3 3-4.6L3.1 13.7l5.2-2.1-3-4.6 4.6 3z"
        fill="currentColor"
        stroke="#16120f"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Sparkle
