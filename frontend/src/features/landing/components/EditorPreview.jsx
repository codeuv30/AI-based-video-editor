import React from 'react';
import { motion } from 'motion/react';
import Timeline from './Timeline';

const decisions = [
  {
    icon: '✓',
    title: '7 dead-air pauses trimmed',
    detail: 'Reduced 14:28 raw cut to 04:18.',
  },
  {
    icon: '◎',
    title: 'Cinematic LUT & -14 LUFS',
    detail: 'Balanced skin tones and vocal clarity.',
  },
];

const EditorPreview = () => (
  <motion.section
    className="editor-preview"
    id="editor"
    aria-label="Editor preview"
    initial={{ opacity: 0, y: 34, scale: 0.985 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className="editor-preview__bar">
      <span className="editor-preview__file">Q4_Product_Launch_Keynote.frame</span>
      <span className="editor-preview__meta">16:9 · 60 FPS</span>
      <span className="editor-preview__time">01:24:12 / 04:18:00</span>
    </div>

    <div className="editor-preview__body">
      <div className="editor-preview__main">
        <div className="player">
          <div className="player__screen" aria-hidden="true" />
          <span className="player__caption">
            Introducing FRAME 2.0 — Built for precision.
          </span>
        </div>
        <Timeline />
      </div>

      <motion.aside
        className="ai-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0, x: 18 },
          visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.13, delayChildren: 0.18 } },
        }}
      >
        <h3 className="ai-panel__title">AI Editing Decisions</h3>
        {decisions.map((decision) => (
          <motion.div
            className="ai-panel__card"
            key={decision.title}
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            <span className="ai-panel__icon">{decision.icon}</span>
            <div>
              <p className="ai-panel__card-title">{decision.title}</p>
              <p className="ai-panel__card-detail">{decision.detail}</p>
            </div>
          </motion.div>
        ))}
        <motion.div
          className="ai-panel__prompt"
          variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
        >
          <span>"Add a subtle zoom effect."</span>
          <span aria-hidden="true">✦</span>
        </motion.div>
      </motion.aside>
    </div>
  </motion.section>
);

export default EditorPreview;
