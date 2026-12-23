import { useState } from "react";
import { Link } from "react-router";
import { Check } from "lucide-react";
import Reveal from "../../../../shared/components/Reveal";
import "./Pricing.css";

const PLANS = [
  {
    name: "Creator Free",
    tagline: "For solo creators testing AI-assisted cuts.",
    price: 0,
    cta: "Start Free",
    featured: false,
    features: [
      "1080p 30 FPS MP4 exports",
      "5 GB cloud project storage",
      "Full 7-track timeline editor",
    ],
  },
  {
    name: "Pro Studio",
    tagline: "For editors shipping weekly long-form & social cuts.",
    price: 29,
    cta: "Upgrade to Pro Studio",
    featured: true,
    features: [
      "4K 60 FPS master exports",
      "50 GB cloud project storage",
      "Unlimited AI analysis & Ask FRAME AI",
    ],
  },
  {
    name: "Team",
    tagline: "For post teams sharing projects and brand kits.",
    price: 79,
    cta: "Start Team Trial",
    featured: false,
    features: [
      "Everything in Pro Studio",
      "Shared workspaces & review links",
      "Priority 4K render queue",
      "Custom presets & brand kit",
    ],
  },
];

const BILLING = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly, save 20%" },
];

const YEARLY_DISCOUNT = 0.8;

const Pricing = () => {
  const [billing, setBilling] = useState("monthly");
  const yearly = billing === "yearly";

  return (
    <section className="pricing section container" id="pricing">
      <div className="pricing__head">
        <Reveal className="section-heading">
          <h2>Simple studio pricing</h2>
          <p>Start editing for free, upgrade when you need 4K masters and team storage.</p>
        </Reveal>

        <fieldset className="billing">
          <legend className="sr-only">Billing period</legend>
          {BILLING.map((option) => (
            <label key={option.id}>
              <input
                type="radio"
                name="billing"
                className="sr-only"
                checked={billing === option.id}
                onChange={() => setBilling(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="pricing__grid">
        {PLANS.map((plan, index) => {
          const price = yearly ? Math.round(plan.price * YEARLY_DISCOUNT) : plan.price;
          let note = "Free plan";
          if (plan.price > 0) note = yearly ? `$${price * 12} billed yearly` : "Billed monthly";

          return (
            <Reveal
              as="article"
              key={plan.name}
              delay={index * 80}
              className={`plan ${plan.featured ? "plan--featured" : ""}`}
            >
              <div className="plan__title">
                <h3>{plan.name}</h3>
                {plan.featured && <span>Recommended</span>}
              </div>
              <p className="plan__tagline">{plan.tagline}</p>
              <p className="plan__price">
                <strong key={price}>${price}</strong> / month
              </p>
              <p className="plan__note">{note}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/register" className={`btn ${plan.featured ? "btn--primary" : "btn--ghost"}`}>
                {plan.cta}
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Pricing;
