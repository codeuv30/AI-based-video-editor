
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
