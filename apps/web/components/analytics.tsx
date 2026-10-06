'use client';

import { useEffect } from 'react';

/**
 * PostHog analytics.
 *
 * The project token is a write-only client key, safe to expose in the browser.
 * The script is loaded after hydration rather than in <head> so it never
 * competes with first paint for bandwidth.
 */
export function Analytics() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';

  useEffect(() => {
    if (!token) return;

    // Avoid double-initialising across hot reloads and client navigations.
    const globalKey = '__posthog_initialised__';
    if (window[globalKey]) return;
    window[globalKey] = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `${host.replace(/\/$/, '')}/static/array.js`;
    script.dataset.posthogToken = token;
    script.dataset.posthogApiHost = host.replace(/\/$/, '');
    document.head.appendChild(script);

    return () => {
      delete window[globalKey];
    };
  }, [token, host]);

  return null;
}

declare global {
  interface Window {
    __posthog_initialised__?: boolean;
  }
}

export default Analytics;
