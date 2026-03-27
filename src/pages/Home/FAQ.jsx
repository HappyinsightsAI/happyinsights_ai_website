/**
 * TASK 3.3 — Heading hierarchy: <h2> for section, <h3> for question titles.
 * id="faq" enables the /#faq anchor link from the navbar.
 *
 * Accessibility: uses <details>/<summary> for native keyboard-accessible
 * accordion — no JavaScript, no aria-expanded state management needed.
 * Screen readers announce these as "collapsed/expanded" natively.
 */

import './FAQ.css';

const FAQS = [
  {
    question: 'What is HappyInsights.ai?',
    answer:
      'HappyInsights.ai is an AI-powered analytics tool that analyses YouTube video comments. It surfaces sentiment trends, generates smart summaries, tracks competitors, and helps creators and brands engage their audience more effectively.',
  },
  {
    question: 'How does the AI comment analysis work?',
    answer:
      'You paste a YouTube video URL (or connect your channel). Our AI reads every comment, categorises topics, detects sentiment (positive/negative/neutral), identifies questions and complaints, and compiles everything into a visual dashboard with a plain-English summary.',
  },
  {
    question: 'Is my YouTube data kept private?',
    answer:
      "Yes. We only read the public comment data available via the YouTube Data API. We don't store your channel credentials, and you can delete your data at any time from the account settings.",
  },
  {
    question: 'Does it work on competitors\' videos?',
    answer:
      "Absolutely — you can analyse any public YouTube video, not just your own. The Competitor Tracking feature lets you monitor up to 5 channels (Pro) or unlimited channels (Agency) side-by-side.",
  },
  {
    question: 'What languages are supported?',
    answer:
      'The AI currently supports English, Spanish, French, German, Portuguese, Japanese, and Korean. More languages are being added regularly. Non-supported language comments are flagged but not analysed.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      "Yes. There's no contract. You can cancel from your account dashboard at any time and you'll retain access until the end of your billing period. No cancellation fees.",
  },
  {
    question: 'What\'s the difference between the Free and Pro plans?',
    answer:
      "The Free plan lets you analyse 3 videos per month with basic AI summaries and sentiment charts. Pro unlocks unlimited videos, competitor tracking, bulk AI replies, trend reports, and priority support. See our Pricing section for the full comparison.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section section--alt faq"
      aria-labelledby="faq-heading"
    >
      <div className="container faq__inner">
        <div className="faq__header">
          <span className="section-label">FAQ</span>
          {/* TASK 3.3 — H2 at the same level as Features and Pricing H2s */}
          <h2 id="faq-heading" className="section-title">
            Frequently asked questions
          </h2>
          <p className="section-subtitle">
            Can't find the answer? Email us at{' '}
            <a href="mailto:hello@happyinsights.ai" className="faq__email-link">
              hello@happyinsights.ai
            </a>
          </p>
        </div>

        <dl className="faq__list">
          {FAQS.map(({ question, answer }) => (
            /*
             * <details>/<summary> provide a native accordion with:
             *  • Keyboard support (Enter/Space to toggle)
             *  • Screen reader "collapsed"/"expanded" announcements
             *  • No JS event handling required for accessibility
             */
            <details key={question} className="faq__item">
              <summary className="faq__question">
                {/*
                 * TASK 3.3 — H3 within FAQ H2 section.
                 * Using a <div role="heading" aria-level="3"> inside <summary>
                 * preserves heading semantics while <details> handles interactivity.
                 */}
                <span role="heading" aria-level="3" className="faq__question-text">
                  {question}
                </span>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="faq__chevron"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>
              <dd className="faq__answer">{answer}</dd>
            </details>
          ))}
        </dl>
      </div>
    </section>
  );
}
