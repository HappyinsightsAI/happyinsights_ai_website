/**
 * TASK 3.4 — Add <main> landmark wrapper around the page's main content.
 *
 * <main> is a HTML5 landmark element that lets screen reader users jump
 * directly to the primary content, skipping repeated nav/header regions.
 * WCAG 2.1 SC 1.3.6 requires landmark regions for the main content area.
 *
 * TASK 3.3 — Heading hierarchy: H1 → H2 → H3 (no skipping).
 *  • The page has ONE <h1> inside <Hero> ("Turn YouTube Comments into…").
 *  • Every major section uses <h2> (Features, Pricing, FAQ).
 *  • Sub-items within a section (feature cards, FAQ items) use <h3>.
 *  • The footer column headings are also <h3> (see Footer.jsx).
 */

import Hero     from './Hero.jsx';
import Features from './Features.jsx';
import Pricing  from './Pricing.jsx';
import FAQ      from './FAQ.jsx';

export default function Home() {
  return (
    /*
     * TASK 3.4 — <main> landmark.
     * One <main> per page. Screen readers (JAWS, NVDA, VoiceOver) expose
     * a "jump to main content" shortcut that targets this element.
     * padding-top offsets the fixed navbar height.
     */
    <main id="main-content" style={{ paddingTop: 'var(--navbar-height)' }}>
      <Hero />
      <Features />
      <Pricing />
      <FAQ />
    </main>
  );
}
