/**
 * TASK 3.3 — Heading hierarchy: Section uses <h2>; cards use <h3>.
 * TASK 1.2 — Feature images use loading="lazy" via OptimizedImage.
 *
 * id="features" enables the /#features anchor link from the navbar and footer.
 */

import OptimizedImage from '../../components/OptimizedImage.jsx';
import './Features.css';

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI Comment Analysis',
    description:
      'Automatically read and understand thousands of YouTube comments. Surface what your audience really thinks in seconds.',
    image: '/images/feature-analysis.webp',
    imageFallback: '/images/feature-analysis.jpg',
    imageAlt: 'AI comment analysis dashboard showing categorised comment themes',
  },
  {
    icon: '❤️',
    title: 'Sentiment Detection',
    description:
      'Instantly measure positive, negative, and neutral sentiment across any video — spot audience mood shifts before they escalate.',
    image: '/images/feature-sentiment.webp',
    imageFallback: '/images/feature-sentiment.jpg',
    imageAlt: 'Sentiment pie chart showing comment mood distribution',
  },
  {
    icon: '✍️',
    title: 'Smart Summaries',
    description:
      "Get a one-paragraph AI summary of your comment section so you don't have to read 10,000 comments to know what people are saying.",
    image: '/images/feature-summaries.webp',
    imageFallback: '/images/feature-summaries.jpg',
    imageAlt: 'AI-generated summary panel for a YouTube video',
  },
  {
    icon: '🔭',
    title: 'Competitor Tracking',
    description:
      "Monitor competitor videos' comments side-by-side. Discover content gaps and audience pain points they're not addressing.",
    image: '/images/feature-competitor.webp',
    imageFallback: '/images/feature-competitor.jpg',
    imageAlt: 'Competitor comparison chart with comment metrics',
  },
  {
    icon: '⚡',
    title: 'Bulk Replies',
    description:
      'Generate and send AI-drafted replies to multiple comments at once. Engage your community in a fraction of the time.',
    image: '/images/feature-replies.webp',
    imageFallback: '/images/feature-replies.jpg',
    imageAlt: 'Bulk reply composer with AI-suggested responses',
  },
  {
    icon: '📊',
    title: 'Trend Reports',
    description:
      "Export insight reports and track comment sentiment over time. Perfect for brand teams who need data, not just gut feel.",
    image: '/images/feature-reports.webp',
    imageFallback: '/images/feature-reports.jpg',
    imageAlt: 'Weekly trend report showing comment analytics over time',
  },
];

export default function Features() {
  return (
    <section
      id="features"           /* enables /#features anchor */
      className="section section--alt features"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="features__header">
          <span className="section-label">Features</span>
          {/* TASK 3.3 — H2 (second level after the hero H1) */}
          <h2 id="features-heading" className="section-title">
            Everything you need to understand your audience
          </h2>
          <p className="section-subtitle">
            From raw comments to actionable insights — HappyInsights does
            the heavy lifting so you can focus on creating.
          </p>
        </div>

        <ul className="features__grid" role="list">
          {FEATURES.map(({ icon, title, description, image, imageFallback, imageAlt }) => (
            <li key={title} className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                {icon}
              </div>
              {/*
               * TASK 3.3 — H3 within the Features H2 section
               * H1 (hero) → H2 (Features section) → H3 (feature title)
               */}
              <h3 className="feature-card__title">{title}</h3>
              <p className="feature-card__desc">{description}</p>

              {/*
               * TASK 1.2 — Below-fold images use lazy loading.
               * Explicit width + height prevent layout shift (CLS).
               */}
              <OptimizedImage
                src={image}
                fallbackSrc={imageFallback}
                alt={imageAlt}
                width={480}
                height={300}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="feature-card__image"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
