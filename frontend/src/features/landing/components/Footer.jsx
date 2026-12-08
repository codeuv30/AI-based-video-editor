import React from 'react';
import { motion } from 'motion/react';

const Footer = () => (
  <motion.footer
    className="footer"
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.7 }}
    transition={{ duration: 0.5 }}
  >
    <div className="footer__brand">
      <span className="footer__logo">FRAME</span>
      <span className="footer__tagline">Precision AI Video Editing</span>
    </div>
    <nav className="footer__links">
      <a href="#dashboard">Dashboard</a>
      <a href="#new-project">New Project</a>
      <a href="#signin">Sign in</a>
      <a href="#start">Create Account</a>
    </nav>
  </motion.footer>
);

export default Footer;
