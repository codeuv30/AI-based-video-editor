import React from 'react';
import { motion } from 'motion/react';

const steps = [
  { num: '01', title: 'UPLOAD', heading: 'Drop raw footage', body: 'MP4, MOV, or WEBM up to 4K with target aspect ratio and pacing.' },
  { num: '02', title: 'ANALYZE', heading: '7-stage inspection', body: 'Detects scenes, transcribes speech, and isolates dead air.' },
  { num: '03', title: 'REVIEW', heading: 'Approve the plan', body: 'Inspect the 4-act breakdown and toggle color, captions, or music.' },
  { num: '04', title: 'EDIT', heading: 'Refine on timeline', body: 'Split, trim, color-grade, and prompt Ask FRAME AI across 7 tracks.' },
  { num: '05', title: 'EXPORT', heading: 'Render master MP4', body: 'Export at 720p, 1080p, or 4K up to 60 FPS with instant download.' },
];

const Workflow = () => (
  <section className="workflow" id="workflow">
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="workflow__title">Transparent from raw file to final export</h2>
      <p className="workflow__subtitle">Every decision is inspectable before a single frame is rendered.</p>
    </motion.div>

    <div className="workflow__grid">
      {steps.map((step, index) => (
        <motion.article
          className="workflow__card"
          key={step.num}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -5, borderColor: 'var(--outlineStrong)' }}
        >
          <span className="workflow__card-num">{step.num} · {step.title}</span>
          <h3 className="workflow__card-heading">{step.heading}</h3>
          <p className="workflow__card-body">{step.body}</p>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Workflow;