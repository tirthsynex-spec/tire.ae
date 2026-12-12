/**
 * Label + control + hint/error wrapper. The control is passed as a child;
 * FormField wires up aria attributes via the `id` prop.
 */
export default function FormField({ id, label, required, optional, hint, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-ink">
        <span>
          {label}
          {required && <span className="ml-0.5 text-accent-600" aria-hidden="true">*</span>}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

/** Props to spread on the input so it is linked to its label, hint and error. */
export const fieldProps = (id, error, hint) => ({
  id,
  name: id,
  'aria-invalid': error ? 'true' : 'false',
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
})
