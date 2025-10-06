'use client';

import { useEffect } from 'react';
import { initializeMixpanel, trackPageView } from '../mixpanel';

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({
  children,
}) => {
  useEffect(() => {
    // Initialize Mixpanel when the app starts
    const mp = initializeMixpanel();

    if (mp) {
      // Track initial page view
      trackPageView('App Initialized');

      // Track page views on route changes
      const handleRouteChange = () => {
        trackPageView();
      };

      // Listen for route changes (Next.js)
      if (typeof window !== 'undefined') {
        window.addEventListener('popstate', handleRouteChange);

        return () => {
          window.removeEventListener('popstate', handleRouteChange);
        };
      }
    }
  }, []);

  return <>{children}</>;
};
