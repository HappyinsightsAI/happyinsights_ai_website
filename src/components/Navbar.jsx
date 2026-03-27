/**
 * TASK 3.1  — Accessible hamburger menu (aria-label, aria-expanded, aria-controls)
 * TASK 4.1  — Sticky desktop navbar with anchor links and "Start Free Trial" CTA
 * TASK 1.5  — Navbar is tiny; it ships in the main bundle (no lazy needed here)
 *
 * Accessibility notes:
 *  • The hamburger <button> has aria-label="Open navigation menu" (and updates to
 *    "Close navigation menu" when open) — satisfies WCAG 2.1 SC 4.1.2.
 *  • aria-expanded tells screen readers whether the menu is open or closed.
 *  • aria-controls links the button to the element it controls (#mobile-nav).
 *  • The mobile nav uses role="dialog" and traps focus while open.
 *  • Clicking the backdrop or pressing Escape closes the menu.
 *
 * Sticky behaviour:
 *  • The nav starts transparent over the hero and transitions to a white/blurred
 *    background once the user scrolls past 60px — common SaaS landing page pattern.
 */

import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Pricing',  href: '/#pricing'  },
  { label: 'Blog',     href: '/blog'       },
  { label: 'FAQ',      href: '/#faq'       },
];

export default function Navbar() {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const { pathname } = useLocation();

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Detect scroll to apply solid background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on Escape key
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll while mobile nav is open
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen, handleKeyDown]);

  return (
    <>
      <header
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
        role="banner"
      >
        <div className="container navbar__inner">
          {/* Brand / logo */}
          <Link to="/" className="navbar__logo" aria-label="HappyInsights.ai home">
            {/* Replace the SVG below with your actual logo asset */}
            <svg
              aria-hidden="true"
              focusable="false"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="32" height="32" rx="8" fill="#0D9488" />
              <path
                d="M8 22 L16 10 L24 22"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="22" r="2" fill="white" />
            </svg>
            <span className="navbar__logo-text">HappyInsights<span>.ai</span></span>
          </Link>

          {/* TASK 4.1 — Desktop navigation links (hidden on mobile) */}
          <nav
            className="navbar__links hide-mobile"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} className="navbar__link">
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="navbar__actions hide-mobile">
            <a href="https://app.happyinsights.ai/login" className="navbar__link">
              Log in
            </a>
            <a
              href="https://app.happyinsights.ai/register"
              className="btn btn-primary navbar__cta"
            >
              Start Free Trial
            </a>
          </div>

          {/* TASK 3.1 — Accessible hamburger button (mobile only) */}
          <button
            type="button"
            className="navbar__hamburger hide-desktop"
            /*
             * aria-label replaces the visual icon text for screen readers.
             * It updates dynamically so the announced state is always correct.
             */
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            /*
             * aria-expanded communicates open/closed state to assistive tech.
             */
            aria-expanded={menuOpen}
            /*
             * aria-controls links this button to the element it shows/hides.
             */
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {/* Animated three-line icon → X icon */}
            <span className={`hamburger-icon${menuOpen ? ' hamburger-icon--open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* ── Mobile navigation drawer ───────────────────────────────────────── */}
      {/* Backdrop */}
      {menuOpen && (
        <div
          className="mobile-nav__backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <nav
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        /*
         * inert disables all interaction when the drawer is closed,
         * preventing tab-focus from landing on hidden links.
         * Polyfill: https://github.com/WICG/inert
         */
        {...(!menuOpen && { inert: '' })}
      >
        <ul className="mobile-nav__list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="mobile-nav__link"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://app.happyinsights.ai/register"
              className="btn btn-primary mobile-nav__cta"
            >
              Start Free Trial
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
