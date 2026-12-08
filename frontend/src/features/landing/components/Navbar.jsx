import React, { useState } from 'react';
import { motion } from 'motion/react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="/" className="navbar__logo" aria-label="FRAME home">
        <span className="navbar__logo-mark">F</span>
        <span className="navbar__logo-word">FRAME</span>
      </a>

      <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
        <a href="#workflow" onClick={() => setOpen(false)}>Workflow</a>
        <a href="#editor" onClick={() => setOpen(false)}>Timeline Editor</a>
        <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
      </nav>

      <div className="navbar__actions">
        <a href="#signin" className="btn btn--ghost">Sign in</a>
        <motion.a
          href="#start"
          className="btn btn--primary"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Start Editing Free
        </motion.a>
      </div>

      <button
        className="navbar__toggle"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span /><span /><span />
      </button>
    </motion.header>
  );
};

export default Navbar;
