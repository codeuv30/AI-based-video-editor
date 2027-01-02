import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X } from "lucide-react";
import { setErrors } from "../state/editor.slice";
import "../stylesheets/ErrorToast.css";

/** Shows whatever is in state.editor.errors, then clears it. */
const ErrorToast = () => {
  const dispatch = useDispatch();
  const errors = useSelector((s) => s.editor.errors);
  const close = () => dispatch(setErrors(null));

  useEffect(() => {
    if (!errors) return;
    const timer = setTimeout(close, 5000);
    return () => clearTimeout(timer);
  }, [errors]);

  return (
    <div className="toasts" role="alert">
      {errors && (
        <div className="toast">
          <div>{Object.entries(errors).map(([key, message]) => <p key={key}>{String(message)}</p>)}</div>
          <button className="icon-btn" aria-label="Dismiss" onClick={close}><X size={14} /></button>
        </div>
      )}
    </div>
  );
};

export default ErrorToast;