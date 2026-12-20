import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Timeline Editor", href: "#editor" },
  { label: "Workflow", href: "#workflow" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#editor");

  const menuVariants = {
    hidden: {
      opacity: 0,
      y: -12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  useEffect(() => {
    if (window.location.pathname !== "/") {
      setActiveSection("");
      return;
    }
    
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const updateActiveSection = () => {
      // Always activate Editor at the very top.
      if (window.scrollY < 50) {
        setActiveSection("#editor");
        return;
      }

      const activationPoint = window.innerHeight * 0.35;

      let active = sections[0];

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= activationPoint) {
          active = section;
        } else {
          break;
        }
      }

      setActiveSection(`#${active.id}`);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0, filter: "blur(6px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Logo */}
      <motion.a
        href="/"
        className="navbar__logo"
        aria-label="FRAME home"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <motion.span
          className="navbar__logo-mark"
          initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          F
        </motion.span>

        <motion.span
          className="navbar__logo-word"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          FRAME
        </motion.span>
      </motion.a>

      {/* Desktop Navigation */}
      <motion.nav
        className="navbar__links"
        initial="hidden"
        animate="visible"
        variants={menuVariants}
      >
        {navLinks.map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            className={activeSection === link.href ? "active" : ""}
            variants={linkVariants}
            onClick={() => setOpen(false)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {link.label}
          </motion.a>
        ))}
      </motion.nav>

      {/* Actions */}
      <motion.div
        className="navbar__actions"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.55 }}
      >
        <motion.a
          href="/login"
          className="btn btn--ghost"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Login
        </motion.a>

        <motion.a
          href="/register"
          className="btn btn--primary"
          whileHover={{
            y: -3,
            scale: 1.035,
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.97 }}
        >
          Start Editing Free
        </motion.a>
      </motion.div>

      {/* Mobile Menu Toggle */}
      <motion.button
        className={`navbar__toggle ${open ? "is-active" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        whileTap={{ scale: 0.9 }}
      >
        <motion.span
          animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        />
        <motion.span
          animate={{
            opacity: open ? 0 : 1,
            x: open ? 10 : 0,
          }}
        />
        <motion.span
          animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        />
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.35,
                }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="/login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              onClick={() => setOpen(false)}
            >
              Login
            </motion.a>

            <motion.a
              href="/register"
              className="btn btn--primary"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setOpen(false)}
            >
              Start Editing Free
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
