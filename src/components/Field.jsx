const BASE_CONTROL =
  'mt-1 block w-full rounded-xl border-2 bg-card px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:ring-2 focus:outline-none'

const CONTROL_STATES = {
  normal: 'border-ink/20 focus:border-ink focus:ring-pink/60',
  invalid: 'border-flare focus:border-flare focus:ring-flare/30',
}

/**
 * Labelled form control.
 *
 * `as` switches between input, textarea and select without duplicating the
 * label/hint/error wiring. Values and validation stay with the caller.
 */
function Field({
  as = 'input',
  id,
  name,
  label,
  hint,
  error,
  required = false,
  className = '',
  ...props
}) {
  const controlId = id ?? name
  const hintId = hint ? `${controlId}-hint` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  const Control = as

  return (
    <div className={className}>
      <label
        htmlFor={controlId}
        className="block text-[10px] font-black tracking-[0.14em] text-muted uppercase"
      >
        {label}
        {required && (
          <span className="ml-1 text-flare" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <Control
        id={controlId}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${BASE_CONTROL} ${error ? CONTROL_STATES.invalid : CONTROL_STATES.normal}`}
        {...props}
      />

      {error ? (
        <p id={errorId} className="mt-1 text-xs font-bold text-flare">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export default Field
