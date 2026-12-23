import { useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";
import "../styles/UserModal.css";

const UserModal = ({ user, onLogout, loading, inline = false }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => !ref.current.contains(event.target) && setOpen(false);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!user) return null;

  const name = user.username || user.email || "User";
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <div className={`user-menu ${inline ? "user-menu--inline" : ""}`} ref={ref}>
      {!inline && (
        <button
          type="button"
          className="user-menu__trigger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={`Account menu for ${name}`}
        >
          {initials}
        </button>
      )}

      {(inline || open) && (
        <div className="user-menu__panel">
          <div className="user-menu__identity">
            <span className="user-menu__avatar" aria-hidden="true">{initials}</span>
            <div>
              <strong>{user.username}</strong>
              <span title={user.email}>{user.email}</span>
            </div>
          </div>
          <button type="button" className="user-menu__item" onClick={onLogout} disabled={loading}>
            <LogOut size={17} aria-hidden="true" />
            {loading ? "Signing out…" : "Sign out"}
          </button>
        </div>
      )}
    </div>
  );
};

export default UserModal;