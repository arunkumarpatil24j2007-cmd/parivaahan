import React from 'react';
import ReactDOM from 'react-dom';

export async function initA11y() {
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    try {
      const axe = await import('@axe-core/react');
      axe.default(React, ReactDOM, 1000);
      // eslint-disable-next-line no-console
      console.log('[A11y] Axe-core accessibility auditing enabled in development mode.');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[A11y] Could not load @axe-core/react:', err);
    }
  }
}
