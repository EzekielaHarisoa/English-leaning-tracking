const VARIANTS = {
  primary: 'bg-bbc-black text-white hover:bg-bbc-red',
  secondary:
    'border border-bbc-border bg-white text-bbc-black hover:border-bbc-black hover:bg-bbc-grey',
  ghost: 'text-bbc-black hover:bg-bbc-grey',
  danger: 'bg-bbc-red text-white hover:bg-bbc-red-dark',
}

const SIZES = {
  sm: 'h-8 gap-1.5 px-2.5 text-xs',
  md: 'h-10 gap-2 px-4 text-sm',
}

/**
 * Button primitive.
 *
 * Square, bold and flat: no shadow, no rounding. `type` defaults to "button"
 * so a control inside a form never submits by accident.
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
      className={`inline-flex items-center justify-center font-bold tracking-tight transition-colors focus-visible:ring-2 focus-visible:ring-bbc-red/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  )
}

export default Button
