import { useId } from 'react';

// Подписанное поле формы: label связан с полем, ошибка читается скринридером
export default function AdminField({ label, value, onChange, type = 'text', rows, error, hint, ...rest }) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;
  const props = {
    id,
    value,
    onChange: (event) => onChange(event.target.value),
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    ...rest,
  };

  return (
    <div className="adm-field">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea rows={rows} {...props} /> : <input type={type} {...props} />}
      {hint && (
        <small id={hintId} className="adm-hint">
          {hint}
        </small>
      )}
      {error && (
        <small id={errorId} className="adm-error">
          {error}
        </small>
      )}
    </div>
  );
}
