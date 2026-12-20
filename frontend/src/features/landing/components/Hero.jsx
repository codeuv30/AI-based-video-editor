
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
