/**
 * TASK 3.2 — Add aria-label to all social media icon links
 * TASK 4.2 — Fix footer links to use proper anchor links (/#features, /#pricing)
 *
 * Accessibility notes:
 *  • Each social icon link contains only an SVG icon (no visible text).
 *    Without aria-label, screen readers would announce "link" with no context.
 *    With aria-label="Follow us on Instagram", it announces the destination.
 *  • SVG icons have aria-hidden="true" + focusable="false" so the icon itself
 *    is not announced separately (the aria-label on the <a> covers it).
 *
 * Navigation fix:
 *  • "Features" now links to "/#features" (hash anchor on home page).
 *  • "Pricing"  now links to "/#pricing".
 *  • This works because <html> has scroll-behavior:smooth in index.css.
 */

import './Footer.css';

// ── Social icon SVGs (inline to avoid extra HTTP requests) ─────────────────
function IconInstagram() {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.1" fill="currentColor" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
    </svg>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────
const FOOTER_COLS = [
  {
    heading: 'Product',
    links: [
      // TASK 4.2: Use hash anchors instead of bare "/"
      { label: 'Features', href: '/#features' },
      { label: 'Pricing',  href: '/#pricing'  },
      { label: 'Blog',     href: '/blog'       },
      { label: 'FAQ',      href: '/#faq'       },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About',   href: '/about'   },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy',  href: '/privacy'  },
      { label: 'Terms of Service', href: '/terms'   },
      { label: 'Cookie Policy',   href: '/cookies'  },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    platform: 'Instagram',
    href: 'https://instagram.com/happyinsightsai',
    Icon: IconInstagram,
    // TASK 3.2 — Descriptive aria-label for icon-only links
    ariaLabel: 'Follow HappyInsights.ai on Instagram',
  },
  {
    platform: 'LinkedIn',
    href: 'https://linkedin.com/company/happyinsightsai',
    Icon: IconLinkedIn,
    ariaLabel: 'Follow HappyInsights.ai on LinkedIn',
  },
  {
    platform: 'Facebook',
    href: 'https://facebook.com/happyinsightsai',
    Icon: IconFacebook,
    ariaLabel: 'Follow HappyInsights.ai on Facebook',
  },
  {
    platform: 'YouTube',
    href: 'https://youtube.com/@happyinsightsai',
    Icon: IconYouTube,
    ariaLabel: 'Watch HappyInsights.ai on YouTube',
  },
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        {/* Brand column */}
        <div className="footer__brand">
          <a href="/" className="footer__logo-link" aria-label="HappyInsights.ai home">
            <span className="footer__logo-text">
              HappyInsights<span>.ai</span>
            </span>
          </a>
          <p className="footer__tagline">
            AI-powered YouTube comment analytics for creators and brands.
          </p>

          {/* TASK 3.2 — Social icons with accessible aria-labels */}
          <div className="footer__social" role="list" aria-label="Social media links">
            {SOCIAL_LINKS.map(({ platform, href, Icon, ariaLabel }) => (
              <a
                key={platform}
                href={href}
                className="footer__social-link"
                /*
                 * aria-label is required because the link contains only an icon —
                 * no visible text. Without it, a screen reader announces "link"
                 * with no destination context.
                 */
                aria-label={ariaLabel}
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <nav className="footer__nav" aria-label="Footer navigation">
          {FOOTER_COLS.map(({ heading, links }) => (
            <div key={heading} className="footer__col">
              {/*
               * TASK 3.3 — Heading hierarchy: Footer uses <h3> because the
               * page H1 is the hero headline and H2s are section titles.
               * Skipping directly to H3 here is intentional footer pattern.
               */}
              <h3 className="footer__col-heading">{heading}</h3>
              <ul className="footer__col-list">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="footer__col-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            © {new Date().getFullYear()} HappyInsights.ai — All rights reserved.
          </p>
          <p className="footer__legal-links">
            <a href="/privacy">Privacy</a>
            <span aria-hidden="true">·</span>
            <a href="/terms">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
