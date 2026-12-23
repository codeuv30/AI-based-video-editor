Navbar.jsx:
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
  <svg
    className="navbar__logo-icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="4"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M9 17V7H15M9 11.5H14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  <span className="navbar__logo-word">FRAME</span>
</MotionLink>

        {/* Desktop Navigation */}
        <nav className="navbar__links">
          {navLinks.map((link) => (
            <MotionLink
              key={link.href}
              to={`/${link.href}`}
              className={activeSection === link.href ? "active" : ""}
              onClick={(event) => handleSectionClick(event, link.href)}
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
            Start Editing Free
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
                    className={activeSection === link.href ? "active" : ""}
                    onClick={(event) => handleSectionClick(event, link.href)}
                  >
                    {link.label}
                  </MotionLink>
                </motion.div>
              ))}

              <div className="navbar__mobile-actions">
                <MotionLink to="/login" onClick={() => setOpen(false)}>
                  Login
                </MotionLink>

                <MotionLink to="/register" onClick={() => setOpen(false)}>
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


Hero.jsx:

import React from "react";
import { motion } from "motion/react";

const Hero = () => (
  <motion.section
    id="#hero"
    className="hero"
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {
        opacity: 0,
        y: 30,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
          staggerChildren: 0.16,
          delayChildren: 0.1,
        },
      },
    }}
  >
    {/* Animated Badge */}
    <motion.span
      className="badge"
      variants={{
        hidden: { opacity: 0, y: 15, scale: 0.92 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.65 },
        },
      }}
      whileHover={{ scale: 1.04 }}
    >
      <motion.i
        className="badge__dot"
        animate={{
          opacity: [1, 0.4, 1],
          scale: [1, 1.35, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      FRAME 2.0 · AI POST-PRODUCTION STUDIO
    </motion.span>

    {/* Hero Heading */}
    <motion.h1
      className="hero__title"
      variants={{
        hidden: {
          opacity: 0,
          y: 25,
          filter: "blur(12px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
    >
      Turn raw footage into a<br />
      timeline you actually control.
    </motion.h1>

    {/* Hero Description */}
    <motion.p
      className="hero__subtitle"
      variants={{
        hidden: {
          opacity: 0,
          y: 18,
          filter: "blur(5px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: {
            duration: 0.8,
            ease: "easeOut",
          },
        },
      }}
    >
      Upload unedited camera rolls. FRAME inspects every scene,
      removes dead air, drafts an editing plan for your approval,
      and delivers a frame-accurate multitrack timeline ready
      for manual refinement.
    </motion.p>
  </motion.section>
);

export default Hero;


EditorPreview.jsx:
import { CirclePlay, MoveRight, Play } from "lucide-react";
import { motion } from "motion/react";

const decisions = [
  {
    icon: "✓",
    title: "7 dead-air pauses trimmed",
    detail: "Reduced 14:28 raw cut to 04:18.",
  },
  {
    icon: "◎",
    title: "Cinematic LUT & -14 LUFS",
    detail: "Balanced skin tones and vocal clarity.",
  },
];

const EditorPreview = () => {
  return (
  <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1 },
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="editor-preview"
    >
      <div className="left">
        {/* Smart Editing Badge */}
        <motion.div
          className="smart-editing-rounded-box"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.span
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <Play size="1.25rem" strokeWidth={4} />
          </motion.span>
          <h1>Smart Editing</h1>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="editor-preview-heading"
          initial={{ opacity: 0, y: 35, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: 0.35,
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h1>
            Turn raw footage into a <br />
            timeline you <span>actually</span> <br />
            control.
          </h1>
        </motion.div>

        {/* Description */}
        <motion.div
          className="editor-preview-paragraph"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.55,
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <p>
            Upload unedited camera rolls. FRAME inspects every <br />
            scene, removes dead air, drafts an editing plan for your <br />
            approval, and delivers a frame-accurate multicrack <br />
            timeline ready for manual refinement. <br />
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="editing-preview-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.75,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.a
            href="/register"
            className="editing-preview-button-1"
            whileHover={{
              y: -5,
              scale: 1.035,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Create Free Account</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <MoveRight size={20} />
            </motion.span>
          </motion.a>

          <motion.a
            href="#workflow"
            className="editing-preview-button-2"
            whileHover={{
              y: -5,
              scale: 1.035,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.span
              className="editing-preview-button-2-play"
              aria-hidden="true"
              whileHover={{ scale: 1.15, rotate: 8 }}
            >
              <CirclePlay color="#a9eac1" />
            </motion.span>
            <span>See How It Works</span>
          </motion.a>
        </motion.div>
      </div>

      <div className="right">
        <img src="/images/EditorPreview.webp" alt="" />
      </div>
    </motion.div>
  );
};

export default EditorPreview;


Workflow.jsx:

import React from "react";
import { motion } from "motion/react";

const steps = [
  { num: "01", title: "UPLOAD", heading: "Drop raw footage", body: "MP4, MOV, or WEBM up to 4K with target aspect ratio and pacing." },
  { num: "02", title: "ANALYZE", heading: "7-stage inspection", body: "Detects scenes, transcribes speech, and isolates dead air." },
  { num: "03", title: "REVIEW", heading: "Approve the plan", body: "Inspect the 4-act breakdown and toggle color, captions, or music." },
  { num: "04", title: "EDIT", heading: "Refine on timeline", body: "Split, trim, color-grade, and prompt Ask FRAME AI across 7 tracks." },
  { num: "05", title: "EXPORT", heading: "Render master MP4", body: "Export at 720p, 1080p, or 4K up to 60 FPS with instant download." },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.15,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Workflow = () => (
  <section className="workflow" id="workflow">

    {/* Section Heading */}
    <motion.div
      className="section-heading"
      variants={headingVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.h2
        className="workflow__title"
        variants={childVariants}
      >
        Transparent from raw file to final export
      </motion.h2>

      <motion.p
        className="workflow__subtitle"
        variants={childVariants}
      >
        Every decision is inspectable before a single frame is rendered.
      </motion.p>
    </motion.div>

    {/* Workflow Steps */}
    <div className="workflow__grid">
      {steps.map((step, index) => (
        <motion.article
          className="workflow__card"
          key={step.num}
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.96,
            filter: "blur(6px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.75,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -7,
            borderColor: "var(--outlineStrong)",
            transition: {
              duration: 0.25,
              ease: "easeOut",
            },
          }}
        >
          {/* Step Number */}
          <motion.span
            className="workflow__card-num"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.12 + 0.2,
            }}
          >
            {step.num} · {step.title}
          </motion.span>

          {/* Step Heading */}
          <motion.h3
            className="workflow__card-heading"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: index * 0.12 + 0.25,
              ease: "easeOut",
            }}
          >
            {step.heading}
          </motion.h3>

          {/* Step Description */}
          <motion.p
            className="workflow__card-body"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: index * 0.12 + 0.35,
              ease: "easeOut",
            }}
          >
            {step.body}
          </motion.p>

          {/* Hover Accent */}
          <motion.div
            className="workflow__card-accent"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            style={{
              transformOrigin: "left",
            }}
          />
        </motion.article>
      ))}
    </div>
  </section>
);

export default Workflow;


Features.jsx:
import React from "react";
import { motion } from "motion/react";
import {
  Star,
  Sparkles,
  Clapperboard,
  Palette,
  AudioLines,
  Box,
  ScanFace,
  Captions,
  Music2,
} from "lucide-react";

const features = [
  {
    badge: "Pro Features",
    badgeIcon: Star,
    title: (
      <>
        Built like a <span>real NLE,</span>
        <br />
        not a toy wrapper.
      </>
    ),
    body: (
      <>
        Work across dedicated video, overlay, motion graphic,
        <br />
        caption, dialogue, music, and SFX tracks with
        <br />
        frame-accurate transport and contextual inspectors.
      </>
    ),
    image: "/images/Features-1.webp",
    chips: [
      {
        id: "multitrack",
        label: (
          <>
            Multi-track
            <br />
            Editing
          </>
        ),
        icon: Clapperboard,
      },
      {
        id: "grading",
        label: (
          <>
            Color
            <br />
            Grading
          </>
        ),
        icon: Palette,
      },
      {
        id: "audio",
        label: (
          <>
            Audio
            <br />
            Enhancement
          </>
        ),
        icon: AudioLines,
      },
      {
        id: "3d",
        label: (
          <>
            3D
            <br />
            Elements
          </>
        ),
        icon: Box,
      },
    ],
  },
  {
    badge: "Ask FRAME AI",
    badgeIcon: Sparkles,
    title: (
      <>
        Prompt-driven
        <br />
        refinements <span>inside</span>
        <br />
        <span>your cut.</span>
      </>
    ),
    body: (
      <>
        Use Ask FRAME AI to duck background music,
        <br />
        restyle captions, or apply subtle punch-in zooms
        <br />
        without digging through menus.
      </>
    ),
    image: "/images/Features-2.webp",
    chips: [
      {
        id: "zoom",
        label: "AI Zoom",
        icon: ScanFace,
      },
      {
        id: "captions",
        label: "Auto Captions",
        icon: Captions,
      },
      {
        id: "ducking",
        label: "Music Ducking",
        icon: Music2,
      },
    ],
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const FeatureCard = ({ feature, index, className }) => {
  const BadgeIcon = feature.badgeIcon;

  return (
    <motion.article
      className={`feature-card ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: cardVariants.hidden,
        visible: {
          ...cardVariants.visible,
          transition: {
            ...cardVariants.visible.transition,
            delay: index * 0.18,
          },
        },
      }}
      whileHover={{
        y: -5,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      {/* Ambient lighting */}
      <div className="feature-card__glow" />

      {/* Text content */}
      <div className="feature-card__content">
        <motion.div
          className="feature-card__badge"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + index * 0.18 }}
        >
          <BadgeIcon
            size={17}
            strokeWidth={2.2}
            className={"feature-card__badge__icon"}
            fill={"#a9eac1"}
          />
          <span>{feature.badge}</span>
        </motion.div>

        <motion.h3
          className="feature-card__title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 + index * 0.18, duration: 0.7 }}
        >
          {feature.title}
        </motion.h3>

        <motion.p
          className="feature-card__text"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + index * 0.18, duration: 0.7 }}
        >
          {feature.body}
        </motion.p>

        {/* Feature chips */}
        <motion.div
          className="feature-card__chips"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.6 + index * 0.18,
              },
            },
          }}
        >
          {feature.chips.map((chip) => {
            const Icon = chip.icon;

            return (
              <motion.div
                className="feature-card__chip"
                key={chip.id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45 },
                  },
                }}
                whileHover={{
                  y: -3,
                  backgroundColor: "rgba(169, 234, 193, 0.12)",
                }}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{chip.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Product artwork */}
      <motion.div
        className="feature-card__media"
        initial={{ opacity: 0, x: 35, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 1,
          delay: 0.3 + index * 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.img
          src={feature.image}
          alt={feature.badge}
          className="feature-card__image"
          whileHover={{
            scale: 1.05,
            transition: { duration: 0.5, ease: "easeOut" },
          }}
        />
      </motion.div>
    </motion.article>
  );
};

const Features = () => (
  <section className="features" id="features">
    {features.map((feature, index) => (
      <FeatureCard
        className={index == 0 ? "left" : "right"}
        key={feature.badge}
        feature={feature}
        index={index}
      />
    ))}
  </section>
);

export default Features;


Pricing.jsx:

import React from "react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Creator Free",
    tagline: "For solo creators testing AI-assisted cuts.",
    price: 0,
    features: [
      "1080p 30 FPS MP4 exports",
      "5 GB cloud project storage",
      "Full 7-track timeline editor",
    ],
    cta: "Start Free",
    recommended: false,
  },
  {
    name: "Pro Studio",
    tagline: "For editors shipping weekly long-form & social cuts.",
    price: 29,
    features: [
      "4K 60 FPS master exports",
      "50 GB cloud project storage",
      "Unlimited AI analysis & Ask FRAME AI",
    ],
    cta: "Upgrade to Pro Studio",
    recommended: true,
  },
];

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.15,
    },
  },
};

const Pricing = () => (
  <section className="pricing" id="pricing">

    {/* Section Heading */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={headingVariants}
    >
      <motion.h2
        className="pricing__title"
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65 },
          },
        }}
      >
        Simple studio pricing
      </motion.h2>

      <motion.p
        className="pricing__subtitle"
        variants={{
          hidden: { opacity: 0, y: 15 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65 },
          },
        }}
      >
        Start editing for free, upgrade when you need 4K masters and team storage.
      </motion.p>
    </motion.div>

    {/* Pricing Cards */}
    <div className="pricing__grid">
      {plans.map((plan, index) => (
        <motion.article
          key={plan.name}
          className={`price-card ${
            plan.recommended ? "price-card--recommended" : ""
          }`}
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.96,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            delay: index * 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -8,
            transition: {
              duration: 0.3,
              ease: "easeOut",
            },
          }}
        >
          {/* Recommended Badge */}
          {plan.recommended && (
            <motion.span
              className="price-card__badge"
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.45,
                duration: 0.5,
                ease: "backOut",
              }}
            >
              Recommended
            </motion.span>
          )}

          {/* Plan Name */}
          <motion.h3
            className="price-card__name"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.18 + 0.2, duration: 0.5 }}
          >
            {plan.name}
          </motion.h3>

          {/* Tagline */}
          <motion.p
            className="price-card__tagline"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.18 + 0.27, duration: 0.5 }}
          >
            {plan.tagline}
          </motion.p>

          {/* Price */}
          <motion.p
            className="price-card__price"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.18 + 0.32,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            ${plan.price} <span>/ month</span>
          </motion.p>

          {/* Features */}
          <ul className="price-card__list">
            {plan.features.map((feature, featureIndex) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.18 + 0.4 + featureIndex * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                }}
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.18 + 0.5 + featureIndex * 0.1,
                    duration: 0.35,
                    ease: "backOut",
                  }}
                >
                  ✓
                </motion.span>
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.a
            href="#start"
            className={`btn btn--block ${
              plan.recommended ? "btn--primary" : "btn--outline"
            }`}
            whileHover={{
              scale: 1.035,
              y: -3,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.97 }}
          >
            {plan.cta}
          </motion.a>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Pricing;


Footer.jsx:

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


Register.jsx:
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import useAuth from "../hooks/useAuth";
import "../stylesheets/RegisterStyles.css";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";
import { motion, AnimatePresence } from "motion/react";

const Register = () => {
  const { register } = useAuth();
  const dispatch = useDispatch();

  const errors = useSelector((state) => state.auth.errors);
  const success = useSelector((state) => state.auth.successMessage);
  const loading = useSelector((state) => state.auth.loading);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fieldErrors = errors?.errors ?? errors ?? {};

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));

    if (formData.password !== formData.confirmPassword) {
      dispatch(
        setErrors({
          confirmPassword: "Passwords do not match",
        }),
      );
      return;
    }

    await register({
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });
  };

  const renderError = (message) => {
    return (
      <AnimatePresence initial={false}>
        {message && (
          <motion.p
            key={message}
            className="register-field-error"
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    );
  };

  return (
    <main className="register-page">
      <div className="register-wrapper">
        <div className="register-brand">
          <div className="register-brand-icon">F</div>
          <span>FRAME</span>
        </div>

        <section className="register-card">
          <header className="register-header">
            <h1>Create your account</h1>
            <p>Start turning raw footage into polished videos.</p>
          </header>

          <AnimatePresence initial={false} mode="sync">
            {fieldErrors.common && (
              <motion.div
                key="common-error"
                className="register-alert register-alert-error"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{
                  height: { duration: 0.25, ease: "easeInOut" },
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25, ease: "easeOut" },
                }}
                layout
              >
                <AlertCircle size={15} />
                <span>{fieldErrors.common}</span>
              </motion.div>
            )}

            {success && (
              <motion.div
                key="success-message"
                className="register-alert register-alert-success"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{
                  height: { duration: 0.25, ease: "easeInOut" },
                  opacity: { duration: 0.2 },
                  y: { duration: 0.25, ease: "easeOut" },
                }}
                layout
              >
                <CheckCircle2 size={15} />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="register-form">
            <div className="register-field">
              <label htmlFor="username">Username</label>

              <input
                id="username"
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                className={fieldErrors.username ? "input-error" : ""}
                required
              />

              {renderError(fieldErrors.username)}
            </div>

            <div className="register-field">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className={fieldErrors.email ? "input-error" : ""}
                required
              />

              {renderError(fieldErrors.email)}
            </div>

            <div className="register-field">
              <label htmlFor="password">Password</label>

              <div
                className={`register-password-wrapper ${
                  fieldErrors.password ? "input-error" : ""
                }`}
              >
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {renderError(fieldErrors.password)}
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div
                className={`register-password-wrapper ${
                  fieldErrors.confirmPassword ? "input-error" : ""
                }`}
              >
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

              {renderError(fieldErrors.confirmPassword)}
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="register-footer">
            <span>Already have an account?</span>
            <a href="/login">Sign in</a>
          </div>
        </section>

        <p className="register-bottom-text">
          FRAME 2.0 · AI POST-PRODUCTION STUDIO
        </p>
      </div>
    </main>
  );
};

export default Register;


Login.jsx:
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import useAuth from "../hooks/useAuth";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";
import "../stylesheets/LoginStyles.css";

const Login = () => {
  const { login } = useAuth();

  const dispatch = useDispatch();

  const errors = useSelector((state) => state.auth.errors);
  const success = useSelector((state) => state.auth.successMessage);
  const loading = useSelector((state) => state.auth.loading);

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const fieldErrors = errors?.errors ?? errors ?? {};

  const identifierError =
    fieldErrors.identifier || fieldErrors.username || fieldErrors.email;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));

    await login({ emailOrUsername: formData.identifier.trim(), password: formData.password });
  };

  const renderError = (message) => (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key={message}
          className="login-field-error"
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -4 }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <main className="login-page">
      <div className="login-wrapper">
        {/* Brand */}
        <div className="login-brand">
          <div className="login-brand-icon">F</div>
          <span>FRAME</span>
        </div>

        {/* Login Card */}
        <section className="login-card">
          <header className="login-header">
            <h1>Welcome back</h1>
            <p>Continue creating something extraordinary.</p>
          </header>

          {/* Common Error */}
          <AnimatePresence initial={false}>
            {fieldErrors.common && (
              <motion.div
                key="login-error"
                className="login-alert login-alert-error"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <AlertCircle size={15} />
                <span>{fieldErrors.common}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success */}
          <AnimatePresence initial={false}>
            {success && (
              <motion.div
                key="login-success"
                className="login-alert login-alert-success"
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <CheckCircle2 size={15} />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="login-form">
            {/* Email or Username */}
            <div className="login-field">
              <label htmlFor="identifier">Email or username</label>

              <input
                id="identifier"
                type="text"
                name="identifier"
                placeholder="Enter your email or username"
                value={formData.identifier}
                onChange={handleChange}
                autoComplete="username"
                className={identifierError ? "input-error" : ""}
                required
              />

              {renderError(identifierError)}
            </div>

            {/* Password */}
            <div className="login-field">
              <div className="login-password-label">
                <label htmlFor="password">Password</label>
                <a href="/forgot-password">Forgot password?</a>
              </div>

              <div
                className={`login-password-wrapper ${
                  fieldErrors.password ? "input-error" : ""
                }`}
              >
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {renderError(fieldErrors.password)}
            </div>

            {/* Submit */}
            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className="login-footer">
            <span>Don't have an account?</span>
            <a href="/register">Create one</a>
          </div>
        </section>

        <p className="login-bottom-text">
          FRAME 2.0 · AI POST-PRODUCTION STUDIO
        </p>
      </div>
    </main>
  );
};

export default Login;

styles.css:
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap");

/* Global theme tokens. Keep these on :root so body can use them too. */
:root {
  color-scheme: dark;
  --background: #0e110f;
  --surfaceSecondary: #141a16;
  --surface: #1a211c;
  --surfaceElevated: #222a24;
  --onSurface: #f2f5f1;
  --onSurfaceVariant: #aab5aa;
  --onSurfaceMuted: #7d897e;
  --primary: #9ac7a4;
  --onPrimary: #101611;
  --primaryHover: #b1d7b8;
  --textHighlight: #9fddaf;
  --primaryContainer: #24372a;
  --onPrimaryContainer: #d0e8d2;
  --outline: #303b33;
  --outlineSubtle: #252e27;
  --outlineStrong: #526255;
  --error: #e58b87;
  --success: #91c99a;
  --warning: #d9b276;
  --clipVideo: #31533d;
  --clipOverlay: #304856;
  --clipCaption: #66502d;
  --clipAudio: #315744;
  --clipMusic: #2d4e5e;
  --clipSfx: #60413a;
  --highlightButton: #a1d9b0;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  background: var(--background);
}
body {
  min-width: 320px;
  min-height: 100vh;
  background:
    radial-gradient(
      ellipse 70% 35% at 50% -12%,
      rgba(116, 158, 124, 0.1),
      transparent 72%
    ),
    var(--background);
  color: var(--onSurface);
  font-family: "Inter", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow-x: hidden;
}
a {
  color: inherit;
  text-decoration: none;
}
.app-root {
  min-height: 100vh;
  background: transparent;
  color: var(--onSurface);
}
::selection {
  background: rgba(154, 199, 164, 0.28);
  color: var(--onSurface);
}

.landing__main {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 32px;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  font:
    500 14px/20px "Inter",
    sans-serif;
  border: 1px solid transparent;
  transition: all 100ms ease-out;
  white-space: nowrap;
}
.btn--lg {
  padding: 14px 26px;
  font-size: 15px;
}
.btn--primary {
  background: var(--highlightButton) !important;
  color: var(--background) !important;
}
.btn--primary:hover {
  background: var(--primaryHover);
}
.btn--outline {
  background: var(--surface);
  border-color: var(--outlineStrong);
}
.btn--outline:hover {
  border-color: var(--primary);
}
.btn--ghost:hover {
  color: var(--primary);
}
.btn__play {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1px solid var(--primary);
  border-radius: 50%;
  color: var(--primary);
  font-size: 8px;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 16px 32px;
  background: var(--background);
  border-bottom: 1px solid var(--outlineSubtle);
}
.navbar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
}
.navbar__logo-mark {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1.5px solid var(--onSurface);
  border-radius: 6px;
  font:
    600 14px "Inter",
    sans-serif;
}
.navbar__logo-word {
  font:
    500 16px "Inter",
    sans-serif;
  letter-spacing: -0.25px;
}
.navbar__links {
  display: flex;
  gap: 28px;
  margin-inline: auto;
}
.navbar__links a {
  font-size: 14px;
  color: var(--onSurfaceVariant);
  transition: color 100ms ease-out;
}
.navbar__links a:hover {
  color: var(--onSurface);
}
.navbar__actions {
  display: flex;
  align-items: center;
  gap: 16px;
}
.navbar__toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 8px;
}
.navbar__toggle span {
  width: 20px;
  height: 1.5px;
  background: var(--onSurface);
  display: block;
}

/* Hero */
.hero {
  padding: 88px 0 48px;
  max-width: 760px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid var(--outline);
  border-radius: 6px;
  background: var(--surface);
  font:
    500 11px/14px "JetBrains Mono",
    monospace;
  letter-spacing: 0.2px;
  color: var(--onSurfaceVariant);
}
.badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--primary);
}
.hero__title {
  margin: 24px 0 20px;
  font:
    500 44px/52px "Inter",
    sans-serif;
  letter-spacing: -0.75px;
}
.hero__subtitle {
  max-width: 640px;
  font-size: 16px;
  line-height: 26px;
  color: var(--onSurfaceVariant);
  margin-bottom: 32px;
}
.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

/* Editor preview */
.editor-preview {
  border: 1px solid var(--outline);
  border-radius: 12px;
  background: var(--surface);
  overflow: hidden;
  margin-bottom: 96px;
}
.editor-preview__bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--outlineSubtle);
}
.editor-preview__file {
  font:
    500 13px/18px "JetBrains Mono",
    monospace;
}
.editor-preview__meta {
  padding: 3px 10px;
  border: 1px solid var(--outline);
  border-radius: 4px;
  background: var(--primaryContainer);
  color: var(--onPrimaryContainer);
  font:
    500 11px/16px "JetBrains Mono",
    monospace;
}
.editor-preview__time {
  margin-left: auto;
  font:
    400 13px/18px "JetBrains Mono",
    monospace;
  color: var(--onSurfaceVariant);
  font-variant-numeric: tabular-nums;
}
.editor-preview__body {
  display: grid;
  grid-template-columns: 1fr 320px;
}

.player {
  position: relative;
  margin: 20px;
  border: 1px solid var(--outline);
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: var(--surfaceSecondary);
}
/* Player — CSS-only screen (replaces .player__poster) */
.player__screen {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 90% 70% at 50% 25%,
      rgba(141, 187, 155, 0.1),
      transparent 60%
    ),
    radial-gradient(
      ellipse at 50% 100%,
      #171c18 0%,
      var(--surfaceSecondary) 70%
    );
}

/* Features */
.features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding-bottom: 96px;
}
.feature-card {
  border: 1px solid var(--outline);
  border-radius: 12px;
  background: var(--surface);
  overflow: hidden;
}
.feature-card__media {
  aspect-ratio: 16 / 8;
  background:
    radial-gradient(
      ellipse 80% 60% at 50% 30%,
      rgba(141, 187, 155, 0.08),
      transparent 65%
    ),
    var(--surfaceSecondary);
  border-bottom: 1px solid var(--outlineSubtle);
}
.feature-card__body {
  padding: 24px;
}
.feature-card__title {
  font:
    500 17px/25px "Inter",
    sans-serif;
  margin-bottom: 8px;
}
.feature-card__text {
  font:
    400 13px/20px "Inter",
    sans-serif;
  color: var(--onSurfaceVariant);
}

/* Pricing */
.pricing {
  padding-bottom: 96px;
  text-align: center;
  font-family: "JetBrains Mono";
}
.pricing__title {
  font:
    500 28px/36px "Inter",
    sans-serif;
  letter-spacing: -0.4px;
}
.pricing__subtitle {
  margin: 8px 0 40px;
  font-size: 15px;
  color: var(--onSurfaceVariant);
}
.pricing__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 400px));
  justify-content: center;
  gap: 24px;
  text-align: left;
}
.price-card {
  position: relative;
  padding: 28px;
  border: 1px solid var(--outline);
  border-radius: 12px;
  background: var(--surface);
}
.price-card--recommended {
  border-color: var(--primary);
}
.price-card__badge {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 3px 10px;
  border-radius: 4px;
  background: var(--primaryContainer);
  color: var(--onPrimaryContainer);
  font:
    500 11px/14px "Inter",
    sans-serif;
}
.price-card__name {
  font:
    500 17px/25px "Inter",
    sans-serif;
}
.price-card__tagline {
  margin: 4px 0 20px;
  font-size: 13px;
  color: var(--onSurfaceVariant);
}
.price-card__price {
  font:
    500 34px/40px "Inter",
    sans-serif;
  letter-spacing: -0.5px;
}
.price-card__price span {
  font:
    400 13px/18px "Inter",
    sans-serif;
  color: var(--onSurfaceVariant);
  letter-spacing: 0;
}
.price-card__list {
  list-style: none;
  margin: 20px 0 24px;
  display: grid;
  gap: 10px;
}
.price-card__list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--onSurfaceVariant);
}
.price-card__list li span {
  color: var(--primary);
  font-size: 12px;
}
.btn--block {
  width: 100%;
  justify-content: center;
}

/* Footer */
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 32px;
  border-top: 1px solid var(--outlineSubtle);
}
.footer__brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.footer__logo {
  font:
    600 15px "Inter",
    sans-serif;
  letter-spacing: -0.25px;
}
.footer__tagline {
  font-size: 12px;
  color: var(--onSurfaceVariant);
}
.footer__links {
  display: flex;
  gap: 24px;
}
.footer__links a {
  font-size: 13px;
  color: var(--onSurfaceVariant);
  transition: color 100ms ease-out;
}
.footer__links a:hover {
  color: var(--onSurface);
}

/* Responsive additions */
@media (max-width: 900px) {
  .features {
    grid-template-columns: 1fr;
    padding-bottom: 64px;
  }
  .pricing__grid {
    grid-template-columns: 1fr;
  }
  .pricing {
    padding-bottom: 64px;
  }
  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
.player__caption {
  position: absolute;
  left: 16px;
  bottom: 16px;
  padding: 8px 14px;
  border-radius: 6px;
  background: rgba(17, 19, 17, 0.85);
  border: 1px solid var(--outline);
  font:
    500 13px/19px "Inter",
    sans-serif;
}

/* AI panel */
.ai-panel {
  padding: 20px;
  border-left: 1px solid var(--outlineSubtle);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ai-panel__title {
  font:
    500 15px/22px "Inter",
    sans-serif;
  margin-bottom: 4px;
}
.ai-panel__card {
  display: flex;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--outline);
  border-radius: 8px;
  background: var(--surfaceElevated);
}
.ai-panel__icon {
  color: var(--success);
  font-size: 15px;
  line-height: 20px;
}
.ai-panel__card-title {
  font:
    500 13px/18px "Inter",
    sans-serif;
}
.ai-panel__card-detail {
  font-size: 12px;
  line-height: 17px;
  color: var(--onSurfaceVariant);
}
.ai-panel__prompt {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--outlineStrong);
  border-radius: 8px;
  background: var(--surfaceSecondary);
  font-size: 12px;
  color: var(--onSurfaceVariant);
}
.ai-panel__prompt span:last-child {
  color: var(--primary);
}

/* Timeline */
.timeline {
  position: relative;
  margin: 0 20px 20px;
  padding: 12px 0;
  border-top: 1px solid var(--outlineSubtle);
}
.timeline__playhead {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 38%;
  width: 1px;
  background: var(--primary);
}
.timeline__track {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
}
.timeline__label {
  width: 24px;
  font:
    500 11px/14px "JetBrains Mono",
    monospace;
  color: var(--onSurfaceMuted);
}
.timeline__lane {
  position: relative;
  flex: 1;
  height: 20px;
}
.timeline__clip {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 4px;
  border: 1px solid var(--outlineSubtle);
}

/* Workflow */
.workflow {
  padding-bottom: 96px;
}
.workflow__title {
  font:
    500 28px/36px "Inter",
    sans-serif;
  letter-spacing: -0.4px;
}
.workflow__subtitle {
  margin: 8px 0 40px;
  font-size: 15px;
  color: var(--onSurfaceVariant);
}
.workflow__grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
.workflow__card {
  padding: 20px;
  border: 1px solid var(--outline);
  border-radius: 12px;
  background: var(--surface);
  transition:
    border-color 100ms ease-out,
    transform 100ms ease-out;
}
.workflow__card:hover {
  border-color: var(--outlineStrong);
  transform: translateY(-2px);
}
.workflow__card-num {
  font:
    500 11px/14px "JetBrains Mono",
    monospace;
  letter-spacing: 0.2px;
  color: var(--primary);
}
.workflow__card-heading {
  margin: 10px 0 8px;
  font:
    500 16px/24px "Inter",
    sans-serif;
}
.workflow__card-body {
  font-size: 13px;
  line-height: 19px;
  color: var(--onSurfaceVariant);
}

/* Responsive */
@media (max-width: 1100px) {
  .editor-preview__body {
    grid-template-columns: 1fr;
  }
  .ai-panel {
    border-left: 0;
    border-top: 1px solid var(--outlineSubtle);
  }
  .workflow__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 720px) {
  .landing__main {
    padding: 0 20px;
  }
  .navbar {
    padding: 14px 20px;
    flex-wrap: wrap;
  }
  .navbar__links {
    display: none;
  }
  .navbar__links.is-open {
    display: flex;
    flex-direction: column;
    width: 100%;
    order: 4;
    padding: 12px 0;
    border-top: 1px solid var(--outlineSubtle);
  }
  .navbar__actions .btn--ghost {
    display: none;
  }
  .navbar__toggle {
    display: flex;
    margin-left: auto;
  }
  .hero {
    padding: 56px 0 40px;
  }
  .hero__title {
    font-size: 30px;
    line-height: 38px;
  }
  .hero__ctas .btn {
    width: 100%;
    justify-content: center;
  }
  .workflow__grid {
    grid-template-columns: 1fr;
  }
  .editor-preview {
    margin-bottom: 64px;
  }
  .editor-preview__time {
    display: none;
  }
}

/* Finish and motion details */
.navbar {
  background: rgba(14, 17, 15, 0.88);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.btn {
  will-change: transform;
}
.btn--primary {
  box-shadow: 0 5px 18px rgba(110, 162, 121, 0.12);
}
.btn--primary:hover {
  box-shadow: 0 8px 24px rgba(110, 162, 121, 0.2);
}
.hero__title {
  color: var(--onSurface);
}
.editor-preview {
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.24);
}
.player__screen {
  background:
    radial-gradient(
      ellipse 80% 70% at 50% 28%,
      rgba(143, 190, 151, 0.12),
      transparent 62%
    ),
    linear-gradient(145deg, #1b241d 0%, #111612 58%, #19231c 100%);
}
.player__screen::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 25%,
    rgba(211, 231, 214, 0.035) 48%,
    transparent 70%
  );
  transform: translateX(-100%);
  animation: preview-sheen 8s ease-in-out infinite;
}
@keyframes preview-sheen {
  0%,
  56% {
    transform: translateX(-100%);
  }
  82%,
  100% {
    transform: translateX(100%);
  }
}
.feature-card {
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.14);
}
.feature-card__media {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse at 50% 10%,
      rgba(154, 199, 164, 0.12),
      transparent 66%
    ),
    #131a15;
}
.feature-card__visual {
  position: relative;
  width: 78%;
  height: 68%;
  border: 1px solid rgba(154, 199, 164, 0.2);
  border-radius: 9px;
  background: linear-gradient(
    145deg,
    rgba(32, 44, 35, 0.92),
    rgba(18, 25, 20, 0.94)
  );
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.22);
  overflow: hidden;
}
.feature-card__visual::before,
.feature-card__visual::after {
  content: "";
  position: absolute;
  left: 5%;
  right: 5%;
  height: 7px;
  border-radius: 3px;
  background: rgba(154, 199, 164, 0.24);
  box-shadow:
    0 17px 0 rgba(154, 199, 164, 0.12),
    0 34px 0 rgba(154, 199, 164, 0.08);
}
.feature-card__visual::before {
  top: 15%;
  width: 34%;
}
.feature-card__visual::after {
  top: 66%;
  height: 16%;
  background: linear-gradient(
    90deg,
    #31533d 0 28%,
    #66502d 28% 54%,
    #304856 54% 82%,
    #315744 82%
  );
  box-shadow: none;
  opacity: 0.8;
}
.feature-card__visual--2 {
  width: 72%;
  background:
    radial-gradient(
      ellipse at 75% 25%,
      rgba(154, 199, 164, 0.18),
      transparent 38%
    ),
    linear-gradient(145deg, rgba(36, 49, 39, 0.94), rgba(18, 25, 20, 0.96));
}
.price-card {
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.14);
}
.price-card--recommended {
  box-shadow: 0 18px 48px rgba(104, 157, 115, 0.09);
}
.workflow__card {
  transition:
    border-color 180ms ease,
    background-color 180ms ease;
}
.workflow__card:hover {
  background: #202920;
}
.timeline__clip {
  transform-origin: left center;
}
.timeline__playhead {
  z-index: 2;
  pointer-events: none;
  box-shadow: 0 0 10px rgba(154, 199, 164, 0.48);
}
.footer {
  color: var(--onSurface);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

/* --- Smart Editing Section Layout --- */
.smart-editing-section {
  position: relative;
  background-color: #0d1117; /* Dark background */
  padding: 6rem 2rem;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.smart-editing-bg-glow {
  position: absolute;
  top: 50%;
  right: 10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle,
    rgba(74, 222, 128, 0.15) 0%,
    transparent 70%
  );
  transform: translateY(-50%);
  z-index: 0;
  border-radius: 50%;
  filter: blur(60px);
}

.smart-editing-container {
  position: relative;
  z-index: 1;
  max-width: 1400px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.3fr; /* Text gets less space than editor */
  gap: 4rem;
  align-items: center;
}

/* --- Left Side Text Content --- */
.smart-editing-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

.badge__icon {
  color: #4ade80;
  font-size: 0.75rem;
}

.smart-editing-title {
  font-size: 3.5rem;
  line-height: 1.1;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.text-green {
  color: #4ade80; /* Mint green accent */
}

.smart-editing-description {
  font-size: 1.125rem;
  color: #9ca3af;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  max-width: 90%;
}

.smart-editing-actions {
  display: flex;
  gap: 1rem;
}

/* --- Buttons --- */
.btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  border-radius: 999px;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn--primary {
  background-color: #b9f8cf; /* Light green */
  color: #0d1117;
}

.btn--primary:hover {
  background-color: #a3f0bc;
}

.btn--secondary {
  background-color: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn--secondary:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

/* --- Editor Preview Layout Adjustments --- */
.editor-preview {
  background-color: #161b22;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.editor-preview__bar {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #0d1117;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 0.75rem;
  color: #9ca3af;
}

.editor-preview__window-controls {
  display: flex;
  gap: 6px;
  margin-right: 16px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot.red {
  background-color: #ff5f56;
}
.dot.yellow {
  background-color: #ffbd2e;
}
.dot.green {
  background-color: #27c93f;
}

.editor-preview__file {
  color: #e5e7eb;
  margin-right: auto;
}

.editor-preview__meta {
  margin-right: 16px;
}

.editor-preview__body {
  display: flex;
  height: 500px;
}

/* Sidebar */
.editor-sidebar {
  width: 80px;
  background-color: #0d1117;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 16px;
  gap: 24px;
}

.editor-sidebar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 0.65rem;
  cursor: pointer;
}

.editor-sidebar__item:hover {
  color: #fff;
}

.editor-sidebar__icon {
  font-size: 1.25rem;
}

/* Main Content inside Editor */
.editor-preview__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #161b22;
}

.player {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background-color: #000;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 16px;
}

.player__screen {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player__play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.5rem;
  backdrop-filter: blur(4px);
}

.player__caption {
  position: absolute;
  bottom: 16px;
  left: 16px;
  color: #fff;
  font-size: 0.875rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
}

/* AI Panel */
.ai-panel {
  width: 300px;
  background-color: #0d1117;
  border-left: 1px solid rgba(255, 255, 255, 0.05);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
}

.ai-panel__title {
  color: #fff;
  font-size: 1rem;
  margin-bottom: 16px;
}

.ai-panel__card {
  background-color: #161b22;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  display: flex;
  gap: 12px;
}

.ai-panel__icon {
  color: #4ade80;
  background-color: rgba(74, 222, 128, 0.1);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
}

.ai-panel__card-title {
  color: #e5e7eb;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 4px;
}

.ai-panel__card-detail {
  color: #6b7280;
  font-size: 0.75rem;
}

.ai-panel__prompt {
  margin-top: auto;
  background-color: #161b22;
  border: 1px solid #4ade80;
  border-radius: 999px;
  padding: 10px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #e5e7eb;
  font-size: 0.875rem;
}

.ai-panel__prompt span:last-child {
  color: #4ade80;
}

/* Responsive */
@media (max-width: 1024px) {
  .smart-editing-container {
    grid-template-columns: 1fr;
  }
  .editor-preview__body {
    flex-direction: column;
    height: auto;
  }
  .editor-sidebar {
    display: none; /* Hide sidebar on mobile */
  }
  .ai-panel {
    width: 100%;
    border-left: none;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
  }
}

.editor-preview {
  background-color: #0c1310;
  padding: 40px 0px 0px 50px;
  display: grid;
  grid-template-areas: "grid-1 grid-2";
}

.editor-preview .left {
  grid-area: "grid-1";
}

.editor-preview .right {
  grid-area: "grid-2";
}

.editor-preview .smart-editing-rounded-box {
  height: fit-content;
  width: fit-content;

  background: var(--background);

  display: flex;
  align-items: center;
  gap: 0.95rem;

  font-size: 15px;
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  color: #a9eac1;

  border: 1px solid var(--outlineSubtle);
  border-radius: 12px;
  border-radius: 50px;

  padding: 7px 20px 7px 10px;
}

.editor-preview .editor-preview-heading {
  font-size: 2.2rem;
  font-weight: 500;
  font-family: "Poppins", sans-serif;
  line-height: 1.3;

  margin-top: 1rem;
}

.editor-preview .editor-preview-heading span {
  color: var(--textHighlight);
}

.editor-preview .editor-preview-paragraph {
  margin-top: 1rem;
}

.editor-preview .editor-preview-paragraph p {
  opacity: 0.75;

  line-height: 1.43;
}

.editor-preview .editing-preview-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  margin-top: 1.75rem;
  margin-bottom: 1.75rem;
}

.editor-preview .editing-preview-buttons .editing-preview-button-1,
.editing-preview-button-2 {
  background-color: var(--highlightButton);
  padding: 7.5px 12px;
  border-radius: 15px;
  display: flex;
  align-items: center;
}

.editor-preview .editing-preview-buttons .editing-preview-button-1 {
  gap: 0.5rem;

  color: var(--background);
  font-size: 13.5px;
  font-family: "Roboto", sans-serif;
  font-weight: 500;

  padding-inline: 1.1rem;
  padding-block: 0.5rem;
}

.editor-preview .editing-preview-buttons .editing-preview-button-2 {
  background: var(--background);

  gap: 0.5rem;

  color: white;
  font-size: 13.5px;
  font-family: "Roboto", sans-serif;
  font-weight: 400;

  outline: 1px solid var(--outlineSubtle);

  padding-inline: 1.1rem;
  padding-block: 0.5rem;
}

/* =========================================
   FEATURE CARD — MAIN GRID
========================================= */

.feature-card {
  background-color: #0c1310;
  padding: 1.5rem 2rem 1.5rem 3rem;

  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.8fr);
  grid-template-areas: "content media";

  align-items: center;
  gap: 0.5rem;

  overflow: hidden;
  min-width: 0;
}

.feature-card__content {
  grid-area: content;
  min-width: 0;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.feature-card__media {
  grid-area: media;
  min-width: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: visible;
  pointer-events: none;
  background: transparent;
}

.feature-card__image {
  display: block;
  max-width: 125%;
  max-height: 380px;

  object-fit: contain;
  object-position: center;

  background: transparent;
  mix-blend-mode: normal;
  border: none;
  outline: none;
  box-shadow: none;
  filter: none;
}

.feature-card {
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
}

.feature-card__content,
.feature-card__media,
.feature-card__glow {
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  background-image: none !important;
}

.feature-card__glow {
  display: none !important;
}

.feature-card::before,
.feature-card::after,
.feature-card__media::before,
.feature-card__media::after,
.feature-card__content::before,
.feature-card__content::after {
  display: none !important;
  content: none !important;
}

/* =========================================
   BADGE
========================================= */

.feature-card__badge {
  height: fit-content;
  width: fit-content;

  background: var(--background);

  display: flex;
  align-items: center;
  gap: 0.95rem;

  font-size: 15px;
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  color: #a9eac1;

  border: 1px solid var(--outlineSubtle);
  border-radius: 50px;

  padding: 7px 20px 7px 10px;
}

/* =========================================
   TITLE AND DESCRIPTION
========================================= */

.feature-card__title {
  font-size: 2.1rem;
  font-weight: 500;
  font-family: "Poppins", sans-serif;
  line-height: 1.2;

  margin-top: 0.8rem;
}

.feature-card__title span {
  color: var(--textHighlight);
}

.feature-card__text {
  margin-top: 0.7rem;
  opacity: 0.75;

  font-size: 14px;
  line-height: 1.4;
  white-space: normal;
}

/* =========================================
   LEFT CARD — VERTICAL FEATURE ITEMS
========================================= */

.feature-card.left .feature-card__chips {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
  justify-items: start;
  gap: 12px;

  width: 100%;
  margin-top: 1.7rem;
}

.feature-card.left .feature-card__chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;

  width: 100%;
  min-width: 0;
  padding: 5px 0;

  border: none;
  background: transparent;
  border-radius: 0;

  color: #e4ebe6;
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;

  cursor: default;

  transition:
    color 0.25s ease,
    transform 0.25s ease;
}

.feature-card.left .feature-card__chip svg {
  width: 28px;
  height: 28px;
  flex-shrink: 0;

  color: #e0eae3;

  transition:
    color 0.25s ease,
    transform 0.25s ease;
}

.feature-card.left .feature-card__chip:hover {
  color: #a9eac1;
  transform: translateY(-3px);
}

.feature-card.left .feature-card__chip:hover svg {
  color: #a9eac1;
  transform: scale(1.08);
}

/* =========================================
   RIGHT CARD — HORIZONTAL ACTION PILLS
========================================= */

.feature-card.right .feature-card__chips {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: nowrap;
  gap: 8px;

  width: max-content;
  max-width: 100%;
  margin-top: 2rem;
}

.feature-card.right .feature-card__chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  flex: 0 0 auto;
  min-height: 48px;
  padding: 0 17px;

  border: 1px solid rgba(169, 234, 193, 0.055);
  border-radius: 14px;
  background: rgba(169, 234, 193, 0.045);

  color: #e2eae4;
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  cursor: default;

  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.feature-card.right .feature-card__chip svg {
  width: 19px;
  height: 19px;
  flex-shrink: 0;

  color: #dcebe1;
}

.feature-card.right .feature-card__chip:hover {
  background: rgba(169, 234, 193, 0.12);
  border-color: rgba(169, 234, 193, 0.2);
  color: #a9eac1;
  transform: translateY(-3px);
}

.feature-card.right .feature-card__chip:hover svg {
  color: #a9eac1;
}

/* =========================================
   TABLET RESPONSIVE
========================================= */

@media (max-width: 900px) {
  .feature-card {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    padding: 1.5rem;
  }

  .feature-card__title {
    font-size: 1.8rem;
  }
}

/* =========================================
   MOBILE RESPONSIVE
========================================= */

@media (max-width: 600px) {
  .feature-card {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "content"
      "media";

    padding: 1.5rem;
  }

  .feature-card__media {
    min-width: 0;
  }

  .feature-card__image {
    max-height: 220px;
  }

  /* Left card */

  .feature-card.left .feature-card__chips {
    gap: 3px;
  }

  .feature-card.left .feature-card__chip {
    font-size: 10px;
  }

  .feature-card.left .feature-card__chip svg {
    width: 23px;
    height: 23px;
  }

  /* Right card */

  .feature-card.right .feature-card__chips {
    width: 100%;
    flex-wrap: wrap;
    gap: 7px;
  }

  .feature-card.right .feature-card__chip {
    min-height: 40px;
    padding: 0 10px;
    font-size: 11px;
  }
}

/* =========================================
   FRAME — RESPONSIVE OVERRIDES
   Append at the END of styles.css
========================================= */

/* Global protection */
html,
body {
  width: 100%;
  max-width: 100%;
}

img,
video,
svg {
  max-width: 100%;
}

.landing__main {
  width: 100%;
  min-width: 0;
}

.hero,
.features,
.workflow,
.pricing,
.editor-preview,
.smart-editing-container {
  min-width: 0;
}

#editor,
#workflow,
#features,
#pricing {
  scroll-margin-top: 90px;
}

/* Navbar */
.navbar {
  width: 100%;
  min-height: 68px;
  padding-inline: clamp(16px, 4vw, 48px);
  gap: 20px;
}

.navbar__links {
  align-items: center;
  gap: clamp(14px, 2.5vw, 30px);
}

.navbar__actions {
  gap: 10px;
}

.navbar__mobile-menu {
  display: none;
}

/* Smart Editing / Editor Preview */
.smart-editing-section {
  padding: clamp(3rem, 7vw, 6rem) clamp(16px, 4vw, 40px);
}

.smart-editing-container {
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(24px, 4vw, 64px);
}

.smart-editing-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  overflow-wrap: break-word;
}

.smart-editing-description {
  max-width: 100%;
  font-size: clamp(0.95rem, 1.2vw, 1.125rem);
}

.editor-preview {
  min-width: 0;
  width: 100%;
  padding: clamp(20px, 3vw, 40px);
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  grid-template-areas: "left right";
  align-items: center;
  gap: clamp(20px, 3vw, 42px);
}

.editor-preview .left {
  grid-area: left;
  min-width: 0;
}

.editor-preview .right {
  grid-area: right;
  min-width: 0;
}

.editor-preview .right img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.editor-preview .editor-preview-heading {
  font-size: clamp(1.5rem, 2.7vw, 2.2rem);
  overflow-wrap: break-word;
}

.editor-preview .editor-preview-heading h1 {
  font-size: inherit;
  line-height: 1.25;
}

.editor-preview .editor-preview-paragraph p {
  font-size: clamp(0.85rem, 1vw, 1rem);
  line-height: 1.65;
  overflow-wrap: break-word;
}

.editor-preview .editing-preview-buttons {
  flex-wrap: wrap;
}

.editor-preview .editing-preview-buttons a {
  max-width: 100%;
}

/* Editor interface */
.editor-preview__body {
  min-width: 0;
}

.editor-preview__main {
  min-width: 0;
}

.ai-panel {
  min-width: 0;
}

.timeline {
  min-width: 0;
  overflow: hidden;
}

.timeline__lane {
  min-width: 0;
}

/* Feature cards */
.features {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 24px);
}

.feature-card {
  min-width: 0;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 16px;
  padding: clamp(18px, 2.5vw, 36px);
}

.feature-card__content,
.feature-card__media {
  min-width: 0;
}

.feature-card__title {
  font-size: clamp(1.4rem, 2.3vw, 2.1rem);
  overflow-wrap: break-word;
}

.feature-card__text {
  overflow-wrap: break-word;
}

.feature-card__media {
  overflow: hidden;
}

.feature-card__image {
  width: 100%;
  max-width: 100%;
  height: auto;
  max-height: 340px;
  object-fit: contain;
}

.feature-card.left .feature-card__chips {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.feature-card.right .feature-card__chips {
  width: 100%;
  flex-wrap: wrap;
}

.feature-card.right .feature-card__chip {
  max-width: 100%;
  white-space: normal;
}

/* Workflow */
.workflow__grid {
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

.workflow__card {
  min-width: 0;
  padding: clamp(14px, 1.5vw, 20px);
}

.workflow__card-heading,
.workflow__card-body {
  overflow-wrap: break-word;
}

/* Pricing */
.pricing__grid {
  grid-template-columns: repeat(2, minmax(0, 400px));
  width: 100%;
}

.price-card {
  min-width: 0;
}

.price-card__badge {
  max-width: calc(100% - 32px);
}

/* Footer */
.footer {
  width: 100%;
  padding-inline: clamp(16px, 4vw, 48px);
}

.footer__links {
  flex-wrap: wrap;
}

/* =========================================
   LARGE TABLETS — 1100px
========================================= */

@media (max-width: 1100px) {
  .smart-editing-container {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .smart-editing-content {
    max-width: 760px;
  }

  .editor-preview {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .editor-preview__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .ai-panel {
    width: 100%;
    border-left: 0;
    border-top: 1px solid var(--outlineSubtle);
  }

  .workflow__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .features {
    grid-template-columns: 1fr;
  }

  .feature-card {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  }
}

/* =========================================
   TABLETS — 768px
========================================= */

@media (max-width: 768px) {
  .landing__main {
    padding-inline: 22px;
  }

  .navbar {
    padding: 12px 20px;
    gap: 12px;
  }

  .navbar__links {
    display: none;
  }

  .navbar__toggle {
    display: flex;
    margin-left: auto;
  }

  .navbar__actions .btn--ghost {
    display: none;
  }

  .navbar__actions .btn--primary {
    padding: 9px 13px;
    font-size: 12px;
  }

  .navbar__mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    overflow: hidden;
    order: 5;
    padding: 12px 0 6px;
    border-top: 1px solid var(--outlineSubtle);
  }

  .navbar__mobile-menu > a {
    display: block;
    padding: 11px 12px;
    border-radius: 7px;
    font-size: 14px;
    color: var(--onSurfaceVariant);
  }

  .navbar__mobile-menu > a:hover {
    background: var(--surface);
    color: var(--primary);
  }

  .navbar__mobile-menu .btn {
    justify-content: center;
    margin-top: 6px;
  }

  .hero {
    padding-top: 64px;
  }

  .hero__title {
    font-size: clamp(2rem, 5vw, 2.75rem);
    line-height: 1.2;
  }

  .editor-preview {
    grid-template-columns: 1fr;
    grid-template-areas:
      "left"
      "right";
    gap: 28px;
    padding: 28px;
  }

  .editor-preview .right {
    width: 100%;
  }

  .editor-preview .right img {
    width: 100%;
  }

  .feature-card {
    padding: 24px;
  }

  .feature-card__title {
    font-size: 1.7rem;
  }

  .workflow__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pricing__grid {
    grid-template-columns: minmax(0, 480px);
  }

  .footer {
    align-items: flex-start;
  }
}

/* =========================================
   MOBILE — 600px
========================================= */

@media (max-width: 600px) {
  .landing__main {
    padding-inline: 16px;
  }

  .navbar {
    padding-inline: 16px;
  }

  .navbar__logo-word {
    font-size: 15px;
  }

  .navbar__actions .btn--primary {
    padding: 8px 10px;
    font-size: 11px;
  }

  .hero {
    padding: 48px 0 32px;
  }

  .hero__title {
    font-size: clamp(1.85rem, 8vw, 2.4rem);
    line-height: 1.2;
    letter-spacing: -0.8px;
  }

  .hero__subtitle {
    font-size: 14px;
    line-height: 1.7;
  }

  .hero__ctas {
    flex-direction: column;
    gap: 12px;
  }

  .hero__ctas .btn {
    width: 100%;
    justify-content: center;
  }

  .smart-editing-section {
    padding: 48px 16px;
  }

  .smart-editing-title {
    font-size: clamp(2rem, 9vw, 2.7rem);
  }

  .smart-editing-description {
    max-width: 100%;
    font-size: 15px;
  }

  .smart-editing-actions {
    width: 100%;
    flex-wrap: wrap;
  }

  .smart-editing-actions .btn {
    justify-content: center;
  }

  .editor-preview {
    padding: 22px 18px;
    gap: 22px;
    margin-bottom: 56px;
  }

  .editor-preview .editor-preview-heading {
    font-size: clamp(1.55rem, 7vw, 2rem);
  }

  .editor-preview .editor-preview-heading br,
  .editor-preview .editor-preview-paragraph br {
    display: none;
  }

  .editor-preview .editor-preview-paragraph p {
    font-size: 13px;
  }

  .editor-preview .editing-preview-buttons {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .editor-preview .editing-preview-buttons a {
    width: 100%;
    justify-content: center;
  }

  .features {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding-bottom: 60px;
  }

  .feature-card {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "content"
      "media";
    gap: 24px;
    padding: 22px;
  }

  .feature-card__content {
    width: 100%;
  }

  .feature-card__badge {
    max-width: 100%;
    font-size: 12px;
    gap: 8px;
    padding: 7px 13px;
  }

  .feature-card__title {
    font-size: clamp(1.5rem, 7vw, 1.9rem);
  }

  .feature-card__text {
    font-size: 13px;
    line-height: 1.65;
  }

  .feature-card__media {
    width: 100%;
    overflow: hidden;
  }

  .feature-card__image {
    width: 100%;
    max-height: 260px;
  }

  .feature-card.left .feature-card__chips {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 8px;
  }

  .feature-card.left .feature-card__chip {
    font-size: 11px;
  }

  .feature-card.right .feature-card__chips {
    width: 100%;
    flex-wrap: wrap;
    gap: 8px;
  }

  .feature-card.right .feature-card__chip {
    min-height: 40px;
    padding: 8px 11px;
    font-size: 11px;
  }

  .workflow {
    padding-bottom: 60px;
  }

  .workflow__title,
  .pricing__title {
    font-size: 24px;
    line-height: 1.3;
  }

  .workflow__subtitle,
  .pricing__subtitle {
    font-size: 13px;
    line-height: 1.6;
    margin-bottom: 28px;
  }

  .workflow__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .workflow__card {
    padding: 18px;
  }

  .pricing {
    padding-bottom: 60px;
  }

  .pricing__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .price-card {
    padding: 24px 20px;
  }

  .price-card__price {
    font-size: 30px;
  }

  .footer {
    padding: 22px 16px;
    gap: 18px;
  }

  .footer__brand {
    flex-wrap: wrap;
    gap: 6px 10px;
  }

  .footer__links {
    gap: 16px;
  }
}

/* =========================================
   SMALL MOBILE — 380px
========================================= */

@media (max-width: 380px) {
  .navbar__actions .btn--primary {
    display: none;
  }

  .hero__title {
    font-size: 1.85rem;
  }

  .smart-editing-rounded-box {
    max-width: 100%;
  }

  .feature-card {
    padding: 17px;
  }

  .feature-card.left .feature-card__chips {
    gap: 12px 4px;
  }

  .price-card__badge {
    font-size: 9px;
    padding: 3px 7px;
  }
}

/* Touch devices */
@media (hover: none) {
  .feature-card.left .feature-card__chip:hover,
  .feature-card.right .feature-card__chip:hover,
  .workflow__card:hover {
    transform: none;
  }
}

/* =========================================
   FRAME NAVBAR — RESTORED DESIGN
========================================= */

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;

  width: 100%;
  min-height: 72px;
  padding: 0 clamp(20px, 4vw, 56px);

  background: rgba(14, 17, 15, 0.88);
  border-bottom: 1px solid rgba(154, 199, 164, 0.08);

  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.navbar__container {
  width: 100%;
  max-width: 1440px;
  min-height: 72px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

/* Logo */

.navbar__logo {
  display: inline-flex;
  align-items: center;

  flex-shrink: 0;

  color: #f2f5f1;
  font-family: "Poppins", sans-serif;
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -1px;

  transition: color 0.25s ease;
}

.navbar__logo:hover {
  color: #a8e6be;
}

/* Desktop Navigation */

.navbar__links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 2.5vw, 34px);

  margin-inline: auto;
}

.navbar__links a {
  position: relative;

  display: inline-flex;
  align-items: center;

  padding: 9px 0;

  color: #858d88;
  font-family: "Inter", sans-serif;
  font-size: 13.5px;
  font-weight: 450;
  letter-spacing: 0.05px;

  white-space: nowrap;

  transition:
    color 0.25s ease,
    opacity 0.25s ease;
}

.navbar__links a:hover {
  color: #d4ddd7;
}

.navbar__links a.active {
  color: #a8e6be;
  font-weight: 500;
}

/* Desktop Actions */

.navbar__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;

  flex-shrink: 0;
}

.navbar__login,
.navbar__register {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  white-space: nowrap;

  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 500;

  transition:
    color 0.25s ease,
    background 0.25s ease,
    border-color 0.25s ease,
    transform 0.2s ease;
}

.navbar__login {
  color: #aab5aa;
  font-size: 13.5px;
  font-family: "Roboto", sans-serif;
  font-weight: 500;
}

.navbar__login:hover {
  color: #a8e6be;
}

.navbar__register {
  min-height: 39px;
  padding: 0 19px;

  color: var(--background);
  font-size: 13.5px;
  font-family: "Roboto", sans-serif;
  font-weight: 500;
  background: #a1d9b0;

  border: 1px solid transparent;
  border-radius: 14px;
}

.navbar__register:hover {
  background: #b1e5bd;
}

/* Remove unwanted global link effects */

.navbar a {
  text-decoration: none;
  text-shadow: none;
}

/* Mobile Menu Button */

.navbar__menu {
  display: none;

  width: 42px;
  height: 42px;

  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 6px;

  background: transparent;
  border: 1px solid var(--outline);
  border-radius: 9px;

  cursor: pointer;

  transition:
    background 0.25s ease,
    border-color 0.25s ease;
}

.navbar__menu:hover {
  background: var(--surface);
  border-color: var(--outlineStrong);
}

.navbar__menu span {
  display: block;

  width: 17px;
  height: 1.5px;

  border-radius: 2px;
  background: #e4ebe6;

  transition:
    transform 0.25s ease,
    opacity 0.2s ease;
}

.navbar__menu.active span:first-child {
  transform: translateY(3.75px) rotate(45deg);
}

.navbar__menu.active span:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

/* Mobile Navigation */

.navbar__mobile {
  display: none;

  width: 100%;
  max-width: 1440px;
  margin: 0 auto;

  overflow: hidden;
}

.navbar__mobile-links {
  display: flex;
  flex-direction: column;
  gap: 5px;

  padding: 12px 0 20px;
  border-top: 1px solid var(--outlineSubtle);
}

.navbar__mobile-links > div > a {
  display: flex;
  align-items: center;

  min-height: 43px;
  padding: 0 12px;

  color: #929b94;
  font-size: 13.5px;
  font-weight: 450;

  border-radius: 7px;

  transition:
    color 0.2s ease,
    background 0.2s ease;
}

.navbar__mobile-links > div > a:hover {
  color: #dce8df;
  background: rgba(154, 199, 164, 0.055);
}

.navbar__mobile-links > div > a.active {
  color: #a8e6be;
  background: rgba(154, 199, 164, 0.075);
}

.navbar__mobile-actions {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-top: 12px;
  padding-top: 16px;

  border-top: 1px solid var(--outlineSubtle);
}

.navbar__mobile-actions a {
  display: flex;
  align-items: center;
  justify-content: center;

  flex: 1;
  min-height: 42px;

  border-radius: 8px;

  font-size: 13px;
  font-weight: 500;
}

.navbar__mobile-actions a:first-child {
  color: #c1cbc3;
  background: var(--surface);

  border: 1px solid var(--outline);
}

.navbar__mobile-actions a:last-child {
  color: #101611;
  background: #a1d9b0;
  border-radius: 14px;
}

/* =========================================
   TABLET & MOBILE
========================================= */

@media (max-width: 850px) {
  .navbar {
    padding-inline: 22px;
  }

  .navbar__container {
    gap: 16px;
  }

  .navbar__links,
  .navbar__actions {
    display: none;
  }

  .navbar__menu {
    display: flex;
    margin-left: auto;
  }

  .navbar__mobile {
    display: block;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding-inline: 17px;
  }

  .navbar__container {
    min-height: 66px;
  }

  .navbar__logo {
    font-size: 20px;
  }
}

/* Reduced Motion */

@media (prefers-reduced-motion: reduce) {
  .navbar *,
  .navbar *::before,
  .navbar *::after {
    transition-duration: 0.01ms !important;
  }
}

.navbar__logo {
  font-family: "Hanken Grotesk", sans-serif;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.navbar__logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #f6f5f1;
  text-decoration: none;
}

.navbar__logo-icon {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  color: #a1d9b0;
}

.navbar__logo-word {
  font-family: "Hanked Grotesk", sans-serif;
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -0.5px;
}


RegisterStyles.css:

@import url("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap");

.register-page {
  min-height: 100vh;
  width: 100%;
  background: #101310;
  color: #e9eee9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 20px;
  font-family: "Hanken Grotesk", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.register-wrapper {
  width: 100%;
  max-width: 394px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Brand */

.register-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 22px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.4px;
}

.register-brand-icon {
  width: 24px;
  height: 24px;
  border: 2px solid #85b99a;
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: #91c5a5;
  font-size: 15px;
  font-weight: 700;
}

/* Card */

.register-card {
  width: 100%;
  padding: 29px 28px 27px;
  background: #1a1d1a;
  border: 1px solid #2b302b;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
}

.register-header {
  margin-bottom: 22px;
}

.register-header h1 {
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.85px;
  line-height: 1.25;
  color: #f0f2ef;
  margin: 0 0 7px;
}

.register-header p {
  color: #929a92;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: 0.05px;
  margin: 0;
}

/* Alerts */

.register-alert {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 17px;
  overflow: hidden;
  will-change: opacity, height;
}

.register-alert svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.register-alert-error {
  color: #e78a86;
  background: rgba(174, 75, 70, 0.09);
  border: 1px solid rgba(203, 104, 98, 0.55);
}

.register-alert-success {
  color: #91c9a5;
  background: rgba(87, 157, 112, 0.09);
  border: 1px solid rgba(104, 174, 128, 0.4);
}

/* Form */

.register-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.register-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.register-field label {
  color: #e4e9e3;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05px;
}

.register-field input {
  width: 100%;
  height: 38px;
  padding: 0 11px;
  background: #131613;
  border: 1px solid #414941;
  border-radius: 7px;
  outline: none;
  color: #e7ece7;
  font-family: "Hanken Grotesk", sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.register-field input::placeholder {
  color: #707970;
  font-weight: 400;
}

.register-field input:focus {
  border-color: #80b596;
  background: #151a15;
  box-shadow: 0 0 0 3px rgba(128, 181, 150, 0.09);
}

.register-field input.input-error {
  border-color: #bd7470;
}

/* Password */

.register-password-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  height: 38px;
  background: #131613;
  border: 1px solid #414941;
  border-radius: 7px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.register-password-wrapper:focus-within {
  border-color: #80b596;
  background: #151a15;
  box-shadow: 0 0 0 3px rgba(128, 181, 150, 0.09);
}

.register-password-wrapper.input-error {
  border-color: #bd7470;
}

.register-password-wrapper input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  background: transparent;
  box-shadow: none;
}

.register-password-wrapper input:focus {
  border: none;
  box-shadow: none;
  background: transparent;
}

.register-password-toggle {
  height: 100%;
  width: 38px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: transparent;
  border: none;
  color: #89958a;
  cursor: pointer;
  transition: color 0.2s ease;
}

.register-password-toggle:hover {
  color: #a5cbb1;
}

/* Field Errors */

.register-field-error {
  color: #d77d78;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  margin: 0;
  overflow: hidden;
  will-change: opacity, height;
}

/* Submit */

.register-submit {
  width: 100%;
  min-height: 39px;
  margin-top: 5px;
  border: 1px solid #8fc5a2;
  border-radius: 7px;
  background: #8fbea0;
  color: #111812;
  font-family: "Hanken Grotesk", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1px;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    opacity 0.2s ease;
}

.register-submit:hover:not(:disabled) {
  background: #a0cdae;
  border-color: #a0cdae;
}

.register-submit:active:not(:disabled) {
  transform: scale(0.99);
}

.register-submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* Footer */

.register-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-top: 1px solid #292e29;
  margin-top: 21px;
  padding-top: 16px;
  font-size: 12px;
  font-weight: 500;
}

.register-footer span {
  color: #939b93;
}

.register-footer a {
  color: #8fbea0;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.register-footer a:hover {
  color: #b1d7bc;
}

/* Bottom Text */

.register-bottom-text {
  margin-top: 18px;
  color: #626c63;
  font-family: "JetBrains Mono", monospace;
  font-size: 9px;
  letter-spacing: 0.8px;
  font-weight: 500;
}

/* Responsive */

@media (max-width: 480px) {
  .register-page {
    padding: 30px 16px;
  }

  .register-card {
    padding: 25px 20px;
  }

  .register-header h1 {
    font-size: 21px;
  }
}

@media (max-width: 360px) {
  .register-card {
    padding: 22px 16px;
  }

  .register-footer {
    font-size: 11px;
  }
}

/* Reduced Motion */

@media (prefers-reduced-motion: reduce) {
  .register-alert,
  .register-field-error,
  .register-field input,
  .register-password-wrapper,
  .register-password-toggle,
  .register-submit,
  .register-footer a {
    transition: none !important;
    animation: none !important;
  }
}


LoginStyles.css:


@import url("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap");

.login-page {
  min-height: 100vh;
  width: 100%;
  background: #101310;
  color: #e9eee9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 20px;
  font-family: "Hanken Grotesk", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.login-wrapper {
  width: 100%;
  max-width: 394px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Brand */

.login-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 22px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.4px;
}

.login-brand-icon {
  width: 24px;
  height: 24px;
  border: 2px solid #85b99a;
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: #91c5a5;
  font-size: 15px;
  font-weight: 700;
}

/* Card */

.login-card {
  width: 100%;
  padding: 29px 28px 27px;
  background: #1a1d1a;
  border: 1px solid #2b302b;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
}

.login-header {
  margin-bottom: 21px;
}

.login-header h1 {
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.85px;
  line-height: 1.25;
  color: #f0f2ef;
  margin: 0 0 7px;
}

.login-header p {
  color: #929a92;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: 0.05px;
  margin: 0;
}

/* Alerts */

.login-alert {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 17px;
  overflow: hidden;
  will-change: opacity, height;
}

.login-alert svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.login-alert-error {
  color: #e78a86;
  background: rgba(174, 75, 70, 0.09);
  border: 1px solid rgba(203, 104, 98, 0.55);
}

.login-alert-success {
  color: #91c9a5;
  background: rgba(87, 157, 112, 0.09);
  border: 1px solid rgba(104, 174, 128, 0.4);
}

/* Form */

.login-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.login-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.login-field label {
  color: #e4e9e3;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05px;
}

/* Inputs */

.login-field input {
  width: 100%;
  height: 38px;
  padding: 0 11px;
  background: #131613;
  border: 1px solid #414941;
  border-radius: 7px;
  outline: none;
  color: #e7ece7;
  font-family: "Hanken Grotesk", sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.login-field input::placeholder {
  color: #707970;
  font-weight: 400;
}

.login-field input:focus {
  border-color: #80b596;
  background: #151a15;
  box-shadow: 0 0 0 3px rgba(128, 181, 150, 0.09);
}

.login-field input.input-error {
  border-color: #bd7470;
}

/* Password Label */

.login-password-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.login-password-label label {
  color: #e4e9e3;
  font-size: 12px;
  font-weight: 600;
}

.login-password-label a {
  color: #929e93;
  text-decoration: none;
  font-size: 11px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.login-password-label a:hover {
  color: #a5cbb1;
}

/* Password Input */

.login-password-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  height: 38px;
  background: #131613;
  border: 1px solid #414941;
  border-radius: 7px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.login-password-wrapper:focus-within {
  border-color: #80b596;
  background: #151a15;
  box-shadow: 0 0 0 3px rgba(128, 181, 150, 0.09);
}

.login-password-wrapper.input-error {
  border-color: #bd7470;
}

.login-password-wrapper input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  background: transparent;
  box-shadow: none;
}

.login-password-wrapper input:focus {
  border: none;
  box-shadow: none;
  background: transparent;
}

.login-password-toggle {
  height: 100%;
  width: 38px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: transparent;
  border: none;
  color: #89958a;
  cursor: pointer;
  transition: color 0.2s ease;
}

.login-password-toggle:hover {
  color: #a5cbb1;
}

/* Field Errors */

.login-field-error {
  color: #d77d78;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  margin: 0;
  overflow: hidden;
  will-change: opacity, height;
}

/* Submit */

.login-submit {
  width: 100%;
  min-height: 39px;
  margin-top: 2px;
  border: 1px solid #8fc5a2;
  border-radius: 7px;
  background: #8fbea0;
  color: #111812;
  font-family: "Hanken Grotesk", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1px;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    opacity 0.2s ease;
}

.login-submit:hover:not(:disabled) {
  background: #a0cdae;
  border-color: #a0cdae;
}

.login-submit:active:not(:disabled) {
  transform: scale(0.99);
}

.login-submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* Footer */

.login-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-top: 1px solid #292e29;
  margin-top: 21px;
  padding-top: 16px;
  font-size: 12px;
  font-weight: 500;
}

.login-footer span {
  color: #939b93;
}

.login-footer a {
  color: #8fbea0;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.login-footer a:hover {
  color: #b1d7bc;
}

/* Bottom Branding */

.login-bottom-text {
  margin-top: 18px;
  color: #626c63;
  font-family: "JetBrains Mono", monospace;
  font-size: 9px;
  letter-spacing: 0.8px;
  font-weight: 500;
}

/* Responsive */

@media (max-width: 480px) {
  .login-page {
    padding: 30px 16px;
  }

  .login-card {
    padding: 25px 20px;
  }

  .login-header h1 {
    font-size: 21px;
  }
}

@media (max-width: 360px) {
  .login-card {
    padding: 22px 16px;
  }

  .login-footer {
    font-size: 11px;
  }
}

/* Reduced Motion */

@media (prefers-reduced-motion: reduce) {
  .login-alert,
  .login-field-error,
  .login-field input,
  .login-password-wrapper,
  .login-password-toggle,
  .login-submit,
  .login-footer a,
  .login-password-label a {
    transition: none !important;
    animation: none !important;
  }
}


Folder Structure:
PS C:\Users\user\Desktop\AI based video editor\frontend> tree /f 
Folder PATH listing
Volume serial number is 148B-0F64
C:.
│   .env
│   .gitignore
│   eslint.config.js
│   index.html
│   package-lock.json
│   package.json
│   README.md
│   vite.config.js
│   
├───public
│   │   favicon.svg
│   │   icons.svg
│   │   
│   └───images
│           EditorPreview.webp
│           Features-1.webp
│           Features-2.webp
│           
└───src
    │   main.jsx
    │   
    ├───app
    │       App.css
    │       App.jsx
    │       app.routes.jsx
    │       app.store.js
    │       
    ├───features
    │   ├───auth
    │   │   ├───components
    │   │   ├───hooks
    │   │   │       useAuth.jsx
    │   │   │       
    │   │   ├───pages
    │   │   │       Login.jsx
    │   │   │       Register.jsx
    │   │   │       
    │   │   ├───services
    │   │   │       auth.api.js
    │   │   │       
    │   │   ├───slice
    │   │   │       auth.slice.js
    │   │   │       
    │   │   └───stylesheets
    │   │           LoginStyles.css
    │   │           RegisterStyles.css
    │   │           
    │   └───landing
    │       ├───components
    │       │       EditorPreview.jsx
    │       │       Features.jsx
    │       │       Footer.jsx
    │       │       Hero.jsx
    │       │       Navbar.jsx
    │       │       Pricing.jsx
    │       │       Timeline.jsx
    │       │       Workflow.jsx
    │       │       
    │       ├───layout
    │       │       LandingLayout.jsx
    │       │       
    │       ├───pages
    │       │       LandingPage.jsx
    │       │       
    │       └───stylesheets
    │               styles.css
    │               
    └───shared
        ├───contexts
        │       ColorContext.jsx
        │       
        └───stylesheets
PS C:\Users\user\Desktop\AI based video editor\frontend> 