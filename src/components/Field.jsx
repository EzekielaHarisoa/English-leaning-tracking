const BASE_CONTROL =
  'mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none'

const CONTROL_STATES = {
  normal: 'border-slate-300 focus:border-slate-400 focus:ring-slate-900/10',
  invalid: 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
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
      <label htmlFor={controlId} className="block text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-red-600" aria-hidden="true">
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
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-1 text-xs text-slate-500">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export default Field
