import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router";

const MotionLink = motion(Link);

const navLinks = [
  { label: "Timeline Editor", href: "#editor" },
  { label: "Workflow", href: "#workflow" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#editor");

  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to a section after navigation or when the URL hash changes.
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    if (!location.hash) return;

    const hash = location.hash;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1));

        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

          setActiveSection(hash);
        }
      });
    });
  }, [location.pathname, location.hash]);

  // Detect the currently visible section.
  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return;

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.35;
      let currentSection = "#editor";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = `#${section.id}`;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [location.pathname]);

  // Navigate to a homepage section.
  const handleSectionClick = (event, hash) => {
    event.preventDefault();
    setOpen(false);

    if (location.pathname !== "/") {
      navigate({
        pathname: "/",
        hash,
      });

      return;
    }

    navigate({
      pathname: "/",
      hash,
    });

    const target = document.getElementById(hash.slice(1));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveSection(hash);
    }
  };

  // Navigate to the homepage using the FRAME logo.
  const handleLogoClick = (event) => {
    setOpen(false);

    if (location.pathname === "/") {
      event.preventDefault();

      navigate("/", { replace: true });
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      setActiveSection("#editor");
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* Logo */}
        <MotionLink
          to="/"
          className="navbar__logo"
          onClick={handleLogoClick}
          whileTap={{ scale: 0.96 }}
        >
          FRAME
        </MotionLink>

        {/* Desktop Navigation */}
        <nav className="navbar__links">
          {navLinks.map((link) => (
            <MotionLink
              key={link.href}
              to={`/${link.href}`}
              className={
                activeSection === link.href ? "active" : ""
              }
              onClick={(event) =>
                handleSectionClick(event, link.href)
              }
              whileTap={{ scale: 0.96 }}
            >
              {link.label}
            </MotionLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          <MotionLink
            to="/login"
            className="navbar__login"
            whileTap={{ scale: 0.96 }}
          >
            Login
          </MotionLink>

          <MotionLink
            to="/register"
            className="navbar__register"
            whileTap={{ scale: 0.96 }}
          >
            Get Started
          </MotionLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`navbar__menu ${open ? "active" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <nav className="navbar__mobile-links">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.2,
                    delay: index * 0.04,
                  }}
                >
                  <MotionLink
                    to={`/${link.href}`}
                    className={
                      activeSection === link.href ? "active" : ""
                    }
                    onClick={(event) =>
                      handleSectionClick(event, link.href)
                    }
                  >
                    {link.label}
                  </MotionLink>
                </motion.div>
              ))}

              <div className="navbar__mobile-actions">
                <MotionLink
                  to="/login"
                  onClick={() => setOpen(false)}
                >
                  Login
                </MotionLink>

                <MotionLink
                  to="/register"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </MotionLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;