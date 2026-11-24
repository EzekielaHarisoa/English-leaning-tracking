const BASE_CONTROL =
  'mt-1 block w-full border bg-white px-3 py-2 text-sm text-bbc-black placeholder:text-slate-400 focus:ring-2 focus:outline-none'

const CONTROL_STATES = {
  normal: 'border-bbc-border focus:border-bbc-black focus:ring-bbc-red/20',
  invalid: 'border-bbc-red focus:border-bbc-red focus:ring-bbc-red/30',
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
        className="block text-[10px] font-bold tracking-wide text-bbc-muted uppercase"
      >
        {label}
        {required && (
          <span className="ml-1 text-bbc-red" aria-hidden="true">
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
        <p id={errorId} className="mt-1 text-xs font-medium text-bbc-red">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1 text-xs text-bbc-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export default Field
