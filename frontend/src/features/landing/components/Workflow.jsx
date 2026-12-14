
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
