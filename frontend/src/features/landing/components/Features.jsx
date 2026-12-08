import React from 'react';
import { motion } from 'motion/react';

const features = [
  {
    title: 'Built like a real NLE, not a toy wrapper',
    body: 'Work across dedicated video, overlay, motion graphic, caption, dialogue, music, and SFX tracks with frame-accurate transport and contextual clip inspectors.',
    image: '/images/Features-2.webp', // Mapped to the layered tracks image
  },
  {
    title: 'Prompt-driven refinements inside your cut',
    body: 'Use Ask FRAME AI right inside the editor dock to duck background music, restyle dynamic captions, or apply subtle punch-in zooms without digging through menus.',
    image: '/images/Features-1.webp', // Mapped to the cinematic zoom image
  },
];

const FeatureCard = ({ title, body, image, index }) => (
  <motion.article
    className="feature-card"
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -5 }}
  >
    <div className="feature-card__media">
      {/* Replaced the empty div with the image tag */}
      <img src={image} alt={title} className="feature-card__image" />
    </div>
    <div className="feature-card__body">
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{body}</p>
    </div>
  </motion.article>
);

const Features = () => (
  <section className="features" id="features">
    {features.map((feature, index) => (
      <FeatureCard key={feature.title} {...feature} index={index} />
    ))}
  </section>
);

export default Features;