/**
 * TASK 3.1 — Add aria-label to the floating chat/help button
 *
 * Problem: A <button> with only an icon has no accessible name.
 * Screen readers would announce "button" with zero context.
 *
 * Fix:
 *  • aria-label="Open live chat" gives it a clear name.
 *  • The icon SVG has aria-hidden="true" so it's not double-announced.
 *  • The button meets the 44×44px minimum touch target (WCAG 2.5.5).
 */

import { useState } from 'react';
import './ChatBubble.css';

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chat-bubble-wrapper">
      {/* ── Tooltip / mini-panel (optional) ────────────────────────────── */}
      {isOpen && (
        <div
          className="chat-bubble__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Live chat"
        >
          <div className="chat-bubble__panel-header">
            <h2 className="chat-bubble__panel-title">Chat with us</h2>
            <button
              type="button"
              className="chat-bubble__panel-close"
              aria-label="Close live chat"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>
          <p className="chat-bubble__panel-body">
            Hi there! 👋 How can we help you today?
          </p>
          <a
            href="mailto:hello@happyinsights.ai"
            className="btn btn-primary chat-bubble__panel-btn"
          >
            Send us a message
          </a>
        </div>
      )}

      {/*
       * TASK 3.1 — The floating button itself.
       * aria-label communicates the purpose; aria-expanded communicates state.
       */}
      <button
        type="button"
        className="chat-bubble__btn"
        aria-label={isOpen ? 'Close live chat' : 'Open live chat'}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {/* Chat icon — hidden from assistive tech (aria-label covers it) */}
        {isOpen ? (
          <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6"  y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>
    </div>
  );
}
