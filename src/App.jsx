/**
 * TASK 1.1 — REACT.LAZY + SUSPENSE CODE SPLITTING
 *
 * Problem: Loading all route components up-front bloats the initial bundle,
 * causing long parse/execute times on first visit (TBT, FCP, LCP all suffer).
 *
 * Fix: React.lazy() + dynamic import() splits each route into its own chunk.
 * The browser only downloads the chunk it actually needs for the current URL.
 *
 * Result:
 *  • Initial JS bundle drops from one large file to a tiny entry + vendor chunks.
 *  • Home page loads without fetching Blog/other page JS at all.
 *  • Subsequent navigation fetches the next chunk in the background.
 */

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ChatBubble from './components/ChatBubble.jsx';
import PageLoader from './components/PageLoader.jsx';

// ─── Lazy-loaded routes ────────────────────────────────────────────────────
// Each dynamic import() becomes a separate JS chunk in the build output.
// The chunk is only fetched when the user navigates to that route.
const Home = lazy(() => import('./pages/Home/index.jsx'));
const Blog = lazy(() => import('./pages/Blog/index.jsx'));
// Add more routes here following the same pattern:
// const Pricing = lazy(() => import('./pages/Pricing/index.jsx'));

export default function App() {
  return (
    <>
      {/* Sticky nav rendered on every page — not lazy (it's tiny & always needed) */}
      <Navbar />

      {/*
       * Suspense provides the fallback UI while the lazy chunk loads.
       * Place Suspense as close to the lazy component as possible so
       * only the content area shows the loader, not the whole page.
       */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"     element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          {/* 404 fallback */}
          <Route path="*"     element={<Home />} />
        </Routes>
      </Suspense>

      <Footer />

      {/* Floating accessible chat/help button */}
      <ChatBubble />
    </>
  );
}
