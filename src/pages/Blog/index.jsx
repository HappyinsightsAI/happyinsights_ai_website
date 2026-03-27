/**
 * Blog page — lazy loaded via React.lazy() in App.jsx.
 * This entire file (+ its CSS) ships in a separate JS chunk.
 * It is only downloaded when the user navigates to /blog.
 *
 * TASK 3.3 — Heading hierarchy:
 *   Page H1 = "Blog" (there's no hero on this page)
 *   Article card title = H2
 *
 * TASK 3.4 — <main> landmark wraps all primary content.
 * TASK 1.2 — Blog post thumbnail images are lazy-loaded WebP.
 */

import OptimizedImage from '../../components/OptimizedImage.jsx';
import './Blog.css';

const POSTS = [
  {
    slug: 'how-to-analyse-youtube-comments-with-ai',
    title: 'How to Analyse YouTube Comments with AI in 2024',
    excerpt:
      'Manually reading comments is dead. Here\'s how AI can surface the insights that actually matter — in under 60 seconds.',
    date: '2024-11-01',
    readTime: '6 min read',
    category: 'Guides',
    image: '/images/blog-ai-comments.webp',
    imageFallback: '/images/blog-ai-comments.jpg',
    imageAlt: 'AI analysing YouTube comment data on a laptop screen',
  },
  {
    slug: 'sentiment-analysis-youtube-creators',
    title: 'Why Sentiment Analysis Is the Missing Metric for YouTube Creators',
    excerpt:
      'Views and watch time tell you what happened. Sentiment tells you why. Here\'s how to use it to improve every video.',
    date: '2024-10-20',
    readTime: '8 min read',
    category: 'Strategy',
    image: '/images/blog-sentiment.webp',
    imageFallback: '/images/blog-sentiment.jpg',
    imageAlt: 'Sentiment analysis graph showing comment mood over time',
  },
  {
    slug: 'competitor-tracking-youtube',
    title: 'Steal Your Competitors\' Best Content Ideas (Ethically)',
    excerpt:
      'Your competitors\' comment sections are a goldmine of content ideas and audience pain points. Here\'s the playbook.',
    date: '2024-10-08',
    readTime: '5 min read',
    category: 'Strategy',
    image: '/images/blog-competitor.webp',
    imageFallback: '/images/blog-competitor.jpg',
    imageAlt: 'Side-by-side comparison of competitor YouTube comment analytics',
  },
];

export default function Blog() {
  return (
    /* TASK 3.4 — <main> landmark */
    <main
      id="main-content"
      className="blog-page"
      style={{ paddingTop: 'var(--navbar-height)' }}
    >
      <div className="container">
        <header className="blog-page__header">
          {/* TASK 3.3 — Single H1 on this page */}
          <h1 className="blog-page__heading">Blog</h1>
          <p className="blog-page__subheading">
            Tips, strategies, and guides for YouTube creators and brands.
          </p>
        </header>

        <ul className="blog-grid" role="list">
          {POSTS.map(({ slug, title, excerpt, date, readTime, category, image, imageFallback, imageAlt }) => (
            <li key={slug} className="blog-card">
              <a href={`/blog/${slug}`} className="blog-card__link" tabIndex={-1} aria-hidden="true">
                {/* TASK 1.2 — Lazy-loaded WebP thumbnail with explicit dimensions */}
                <OptimizedImage
                  src={image}
                  fallbackSrc={imageFallback}
                  alt={imageAlt}
                  width={640}
                  height={360}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="blog-card__image"
                />
              </a>
              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <span className="blog-card__category">{category}</span>
                  <span className="blog-card__dot" aria-hidden="true">·</span>
                  <time dateTime={date} className="blog-card__date">
                    {new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                  <span className="blog-card__dot" aria-hidden="true">·</span>
                  <span className="blog-card__read-time">{readTime}</span>
                </div>
                {/*
                 * TASK 3.3 — H2 for article titles (second level after page H1 "Blog")
                 */}
                <h2 className="blog-card__title">
                  <a href={`/blog/${slug}`} className="blog-card__title-link">
                    {title}
                  </a>
                </h2>
                <p className="blog-card__excerpt">{excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
