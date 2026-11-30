const VARIANTS = {
  primary: 'border-ink bg-ink text-paper hover:border-flare hover:bg-flare',
  secondary: 'border-ink bg-card text-ink hover:bg-pink-soft',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-pink-soft',
  danger: 'border-flare bg-flare text-white hover:border-ink hover:bg-ink',
}

const SIZES = {
  sm: 'h-8 gap-1.5 px-3 text-xs',
  md: 'h-10 gap-2 px-4 text-sm',
}

/**
 * Button primitive.
 *
 * A round pill with a two-pixel ink outline: the shape used by the question
 * cards. `type` defaults to "button" so a control inside a form never submits
 * by accident.
 */
function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full border-2 font-bold tracking-tight transition-colors focus-visible:ring-2 focus-visible:ring-flare/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  )
}

export default Button
