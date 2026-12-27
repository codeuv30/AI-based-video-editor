import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Logo from "../../../../shared/components/Logo";
import { useActiveSection } from "../../../../shared/hooks/useActiveSection";
import useScrollTo from "../../../../shared/hooks/useScrollTo";
import "./Navbar.css";
import PageTransition from "../../../../shared/components/PageTransition";
import { useSelector } from "react-redux";
import UserModal from "../../../../shared/components/UserModal";
import useAuth from "../../../../features/auth/hooks/useAuth";

const NAV_LINKS = [
  { label: "Editor", id: "editor-preview" },
  { label: "Workflow", id: "workflow" },
  { label: "Features", id: "features" },
  { label: "Pricing", id: "pricing" },
];
const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const scrollTo = useScrollTo();
  const active = useActiveSection(SECTION_IDS);
  const user = useSelector((state) => state.auth.user);
  const { logout, loading, errors, success, reset } = useAuth();
  const message = errors.common || success;

  // Hide the toast after a few seconds.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(reset, 4000);
    return () => clearTimeout(timer);
  }, [message, reset]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu on Escape, or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event) => event.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 861px)");
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const goToSection = (event, id) => {
    setOpen(false);
    // Same hash again: the router won't change anything, so scroll by hand.
    if (hash === `#${id}`) {
      event.preventDefault();
      scrollTo(id);
    }
  };

  const goHome = (event) => {
    event.preventDefault();
    setOpen(false);
    if (hash) navigate("/", { replace: true });
    scrollTo(null);
  };

  const sectionLinks = NAV_LINKS.map(({ label, id }) => (
    <Link
      key={id}
      to={{ pathname: "/", hash: `#${id}` }}
      className={active === `#${id}` ? "is-active" : undefined}
      aria-current={active === `#${id}` ? "location" : undefined}
      onClick={(event) => goToSection(event, id)}
    >
      {label}
    </Link>
  ));

  return (
    <>
      <header className={`navbar ${scrolled || open ? "is-solid" : ""}`}>
        <div className="navbar__bar container">
          <Logo onClick={goHome} />
          <nav className="navbar__links" aria-label="Primary">{sectionLinks}</nav>
          <div className="navbar__actions">
            {user ? (
              <UserModal user={user} onLogout={logout} loading={loading} />
            ) : (
              <>
                <PageTransition strips={10} stripColor={["#3F7254", "#223128"][(Math.floor(Math.random() * 2))]} to="/login" className="navbar__login">
                  Log in
                </PageTransition>
                <PageTransition strips={10} stripColor={["#3F7254", "#223128"][(Math.floor(Math.random() * 2))]} to="/register" className="btn btn--primary navbar__cta">
                  Start editing free
                </PageTransition>
              </>
            )}
          </div>
          <button
            type="button"
            className="navbar__burger"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
          </button>
        </div>

        <div id="mobile-menu" className={`navbar__mobile ${open ? "is-open" : ""}`} inert={!open}>
          <div>
            <nav className="navbar__mobile-inner container" aria-label="Mobile">
              {sectionLinks}
              <div className="navbar__mobile-actions">
                {user ? (
                  <UserModal user={user} onLogout={logout} loading={loading} inline />
                ) : (
                  <>
                    <Link to="/login" className="btn btn--ghost">Log in</Link>
                    <Link to="/register" className="btn btn--primary">Start editing free</Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>

      {message && (
        <p className={`toast ${errors.common ? "toast--error" : ""}`} role="status">
          {message}
        </p>
      )}
    </>
  );
};

export default Navbar;