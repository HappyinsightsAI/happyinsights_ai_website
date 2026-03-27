/**
 * TASK 3.3 — Heading hierarchy: <h2> for section, <h3> for plan names.
 * id="pricing" enables /#pricing anchor from navbar and footer.
 */

import './Pricing.css';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individual creators getting started.',
    cta: 'Start Free',
    ctaHref: 'https://app.happyinsights.ai/register',
    highlighted: false,
    features: [
      '3 videos per month',
      'AI comment summaries',
      'Basic sentiment chart',
      'Export to CSV',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'For serious creators who publish frequently.',
    cta: 'Start Free Trial',
    ctaHref: 'https://app.happyinsights.ai/register?plan=pro',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Unlimited videos',
      'Advanced sentiment analysis',
      'Competitor tracking (5 channels)',
      'Bulk AI replies',
      'Trend reports',
      'Priority email support',
    ],
  },
  {
    name: 'Agency',
    price: '$99',
    period: 'per month',
    description: 'For teams and agencies managing multiple brands.',
    cta: 'Contact Sales',
    ctaHref: 'mailto:sales@happyinsights.ai',
    highlighted: false,
    features: [
      'Everything in Pro',
      '5 team seats',
      'Unlimited competitor tracking',
      'White-label reports',
      'Dedicated account manager',
      'Custom integrations',
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="pricing__header">
          <span className="section-label">Pricing</span>
          {/* TASK 3.3 — H2 at the same level as Features H2 */}
          <h2 id="pricing-heading" className="section-title">
            Simple, transparent pricing
          </h2>
          <p className="section-subtitle">
            Start free. Upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <ul className="pricing__grid" role="list">
          {PLANS.map(({ name, price, period, description, cta, ctaHref, highlighted, badge, features }) => (
            <li
              key={name}
              className={`pricing-card${highlighted ? ' pricing-card--highlighted' : ''}`}
            >
              {badge && (
                <span className="pricing-card__badge" aria-label={`${badge} plan`}>
                  {badge}
                </span>
              )}
              {/*
               * TASK 3.3 — H3 within Pricing H2 section
               */}
              <h3 className="pricing-card__name">{name}</h3>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">{price}</span>
                <span className="pricing-card__period">/{period}</span>
              </div>
              <p className="pricing-card__desc">{description}</p>

              <a
                href={ctaHref}
                className={`btn ${highlighted ? 'btn-primary' : 'btn-outline'} pricing-card__cta`}
              >
                {cta}
              </a>

              <ul className="pricing-card__features" aria-label={`${name} plan features`}>
                {features.map((feature) => (
                  <li key={feature} className="pricing-card__feature">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="pricing-card__check"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
