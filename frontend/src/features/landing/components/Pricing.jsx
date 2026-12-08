import React from 'react';
import { motion } from 'motion/react';

const plans = [
  {
    name: 'Creator Free',
    tagline: 'For solo creators testing AI-assisted cuts.',
    price: 0,
    features: ['1080p 30 FPS MP4 exports', '5 GB cloud project storage', 'Full 7-track timeline editor'],
    cta: 'Start Free',
    recommended: false,
  },
  {
    name: 'Pro Studio',
    tagline: 'For editors shipping weekly long-form & social cuts.',
    price: 29,
    features: ['4K 60 FPS master exports', '50 GB cloud project storage', 'Unlimited AI analysis & Ask FRAME AI'],
    cta: 'Upgrade to Pro Studio',
    recommended: true,
  },
];

const Pricing = () => (
  <section className="pricing" id="pricing">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="pricing__title">Simple studio pricing</h2>
      <p className="pricing__subtitle">
        Start editing for free, upgrade when you need 4K masters and team storage.
      </p>
    </motion.div>

    <div className="pricing__grid">
      {plans.map((plan, index) => (
        <motion.article
          key={plan.name}
          className={`price-card ${plan.recommended ? 'price-card--recommended' : ''}`}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: index * 0.12 }}
          whileHover={{ y: -5 }}
        >
          {plan.recommended && <span className="price-card__badge">Recommended</span>}
          <h3 className="price-card__name">{plan.name}</h3>
          <p className="price-card__tagline">{plan.tagline}</p>
          <p className="price-card__price">${plan.price} <span>/ month</span></p>
          <ul className="price-card__list">
            {plan.features.map((feature) => (
              <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
            ))}
          </ul>
          <motion.a
            href="#start"
            className={`btn btn--block ${plan.recommended ? 'btn--primary' : 'btn--outline'}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {plan.cta}
          </motion.a>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Pricing;
