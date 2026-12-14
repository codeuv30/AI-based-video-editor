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
