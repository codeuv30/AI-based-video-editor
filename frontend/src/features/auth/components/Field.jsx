/** Label, optional trailing hint, control and error message. */
const Field = ({ id, label, error, hint, note, children }) => (
  <div className="auth-field">
    <div className="auth-field__label-row">
      <label htmlFor={id}>{label}</label>
      {hint}
    </div>
    {children}
    {note && !error && <p className="auth-field__note" id={`${id}-note`}>{note}</p>}
    {error && <p className="auth-field__error" id={`${id}-error`}>{String(error)}</p>}
  </div>
);

export default Field;
