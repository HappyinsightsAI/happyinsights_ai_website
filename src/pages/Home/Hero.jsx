/**
 * TASK 3.3 — Heading hierarchy: This section contains the ONE page <h1>.
 * TASK 1.2 — LCP image uses priority prop (eager load + fetchPriority=high).
 *             The src is also preloaded in index.html <head> for maximum LCP gain.
 */

import OptimizedImage from '../../components/OptimizedImage.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        {/* ── Copy column ─────────────────────────────────────────────── */}
        <div className="hero__copy">
          <span className="section-label" aria-hidden="true">
            AI-Powered YouTube Analytics
          </span>

          {/*
           * TASK 3.3 — Single H1 per page. Describes the primary value prop.
           * Subsequent sections use H2; cards/items within them use H3.
           */}
          <h1 id="hero-heading" className="hero__heading">
            Turn YouTube Comments into&nbsp;
            <span className="hero__heading-highlight">Growth Intelligence</span>
          </h1>

          <p className="hero__subheading">
            HappyInsights uses AI to analyse thousands of YouTube comments in
            seconds — surfacing sentiment trends, smart summaries, competitor
            insights, and bulk-reply tools so creators and brands can act fast.
          </p>

          <div className="hero__actions">
            <a
              href="https://app.happyinsights.ai/register"
              className="btn btn-primary hero__cta-primary"
            >
              Start Free Trial
              <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="/#features" className="btn btn-outline">
              See how it works
            </a>
          </div>

          <p className="hero__disclaimer">
            Free for 3 videos · No credit card required
          </p>
        </div>

        {/* ── Hero image (LCP element) ─────────────────────────────────── */}
        <div className="hero__image-wrapper" aria-hidden="true">
          {/*
           * TASK 1.2 — priority=true sets:
           *   loading="eager"
           *   fetchPriority="high"
           *   decoding="sync"
           * Combined with the <link rel="preload"> in index.html this gives
           * the browser every signal to fetch this image first.
           *
           * Replace the src with your actual dashboard screenshot in WebP.
           * Recommended size: 960×600 px, quality 80, WebP.
           */}
          <OptimizedImage
            src="/images/hero-dashboard.webp"
            fallbackSrc="/images/hero-dashboard.jpg"
            alt="HappyInsights dashboard showing YouTube comment sentiment analysis with charts and insights"
            width={960}
            height={600}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="hero__image"
          />
        </div>
      </div>

      {/* Social proof strip */}
      <div className="hero__proof">
        <div className="container">
          <p className="hero__proof-text">
            Trusted by{' '}
            <strong>2,000+ creators and brands</strong>
            {' '}worldwide
          </p>
        </div>
      </div>
    </section>
  );
}
