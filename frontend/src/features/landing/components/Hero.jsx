import React from 'react';
import { motion } from 'motion/react';

const Hero = () => (
  <motion.section
    className="hero"
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0, y: 22 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.12 },
      },
    }}
  >
    <motion.span
      className="badge"
      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
    >
      <i className="badge__dot" />
      FRAME 2.0 · AI POST-PRODUCTION STUDIO
    </motion.span>

    <motion.h1
      className="hero__title"
      variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
    >
      Turn raw footage into a<br />
      timeline you actually control.
    </motion.h1>

    <motion.p
      className="hero__subtitle"
      variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
    >
      Upload unedited camera rolls. FRAME inspects every scene, removes dead air,
      drafts an editing plan for your approval, and delivers a frame-accurate
      multitrack timeline ready for manual refinement.
    </motion.p>

    <motion.div
      className="hero__ctas"
      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
    >
      <motion.a
        href="#start"
        className="btn btn--primary btn--lg"
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Create Free Account <span aria-hidden="true">→</span>
      </motion.a>
      <motion.a
        href="#workflow"
        className="btn btn--outline btn--lg"
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="btn__play" aria-hidden="true">▶</span> See How It Works
      </motion.a>
    </motion.div>
  </motion.section>
);

export default Hero;
