import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Field from "./Field";

const PasswordField = ({ id, label, error, hint, note, ...inputProps }) => {
  const [show, setShow] = useState(false);
  const Icon = show ? EyeOff : Eye;
  let describedBy;
  if (error) describedBy = `${id}-error`;
  else if (note) describedBy = `${id}-note`;

  return (
    <Field id={id} label={label} error={error} hint={hint} note={note}>
      <div className="auth-password">
        <input
          id={id}
          name={id}
          className="auth-input"
          type={show ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          autoCapitalize="none"
          spellCheck={false}
          required
          {...inputProps}
        />
        <button type="button" onClick={() => setShow((value) => !value)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
          <Icon size={18} aria-hidden="true" />
        </button>
      </div>
    </Field>
  );
};

export default PasswordField;
