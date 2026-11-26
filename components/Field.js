// A labelled form field with an optional hint and error message.
// Give the input inside the same `id` as the field's `name`.
export default function Field({ name, label, optional = false, hint, error, children, className = "" }) {
  return (
    <div className={`field${error ? " field--error" : ""} ${className}`}>
      <label htmlFor={name}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="field__hint" id={`${name}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// Props for an input inside <Field>, wiring up accessibility attributes
export function inputProps(name, error, hint) {
  return {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : hint ? `${name}-hint` : undefined,
  };
}

// A hidden field that only spam bots fill in
export function SpamTrap() {
  return (
    <div className="spam-trap" aria-hidden="true">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
