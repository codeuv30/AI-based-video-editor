
import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router";

const MotionLink = motion(Link);

const Footer = () => (
  <motion.footer
    className="footer"
    initial={{
      opacity: 0,
      y: 35,
      filter: "blur(6px)",
    }}
    whileInView={{
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
    }}
    viewport={{
      once: true,
      amount: 0.3,
    }}
    transition={{
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    {/* Brand */}
    <motion.div
      className="footer__brand"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.15 },
        },
      }}
    >
      <MotionLink
        to="/"
        className="footer__logo"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55 },
          },
        }}
        whileHover={{ letterSpacing: "0.12em" }}
      >
        FRAME
      </MotionLink>

      <motion.span
        className="footer__tagline"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55 },
          },
        }}
      >
        Precision AI Video Editing
      </motion.span>
    </motion.div>

    {/* Footer Links */}
    <motion.nav
      className="footer__links"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
          },
        },
      }}
    >
      {[
        { label: "Dashboard", href: "/dashboard" },
        { label: "New Project", href: "/dashboard/new-project" },
        { label: "Sign in", href: "/login" },
        { label: "Create Account", href: "/register" },
      ].map((link) => (
        <MotionLink
          key={link.href}
          to={link.href}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5 },
            },
          }}
          whileHover={{
            y: -3,
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.96 }}
        >
          {link.label}
        </MotionLink>
      ))}
    </motion.nav>
  </motion.footer>
);

export default Footer;
