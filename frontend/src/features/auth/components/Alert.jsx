import { AlertCircle, CheckCircle2 } from "lucide-react";

const Alert = ({ type = "error", message }) => {
  const Icon = type === "success" ? CheckCircle2 : AlertCircle;

  // The live region stays mounted so screen readers announce new messages.
  return (
    <div role={type === "error" ? "alert" : "status"}>
      {message && (
        <p className={`auth-alert auth-alert--${type}`}>
          <Icon size={17} aria-hidden="true" />
          <span>{String(message)}</span>
        </p>
      )}
    </div>
  );
};

export default Alert;
