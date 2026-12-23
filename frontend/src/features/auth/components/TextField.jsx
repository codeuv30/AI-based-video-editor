import Field from "./Field";

const TextField = ({ id, label, error, ...inputProps }) => (
  <Field id={id} label={label} error={error}>
    <input
      id={id}
      name={id}
      className="auth-input"
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      autoCapitalize="none"
      spellCheck={false}
      required
      {...inputProps}
    />
  </Field>
);

export default TextField;
