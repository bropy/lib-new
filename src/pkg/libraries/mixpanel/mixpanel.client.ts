import mixpanel from 'mixpanel-browser';
import { envClient } from '@/config/env';

let mixpanelInstance: typeof mixpanel | null = null;
let isInitialized = false;

/**
 * Initialize Mixpanel (only once)
 */
export const initializeMixpanel = () => {
  if (isInitialized && mixpanelInstance) {
    return mixpanelInstance;
  }

  const token = envClient.NEXT_PUBLIC_MIXPANEL_TOKEN;

  if (!token) {
    console.warn(
      'Mixpanel token not found. Please set NEXT_PUBLIC_MIXPANEL_TOKEN in your environment variables.'
    );
    return null;
  }

  try {
    mixpanel.init(token, {
      debug: process.env.NODE_ENV === 'development',
      track_pageview: true,
      persistence: 'localStorage',
      api_host: 'https://api.mixpanel.com',
    });

    mixpanelInstance = mixpanel;
    isInitialized = true;

    console.log('Mixpanel initialized successfully');
    return mixpanelInstance;
  } catch (error) {
    console.error('Failed to initialize Mixpanel:', error);
    return null;
  }
};

/**
 * Get Mixpanel instance
 */
export const getMixpanelInstance = () => {
  if (!mixpanelInstance) {
    return initializeMixpanel();
  }
  return mixpanelInstance;
};

/**
 * Track events with Mixpanel
 */
export const trackEvent = (
  eventName: string,
  properties?: Record<string, any>
) => {
  const mp = getMixpanelInstance();
  if (mp) {
    try {
      mp.track(eventName, {
        ...properties,
        timestamp: new Date().toISOString(),
        page_url:
          typeof window !== 'undefined' ? window.location.href : undefined,
      });
      console.log('Mixpanel event tracked:', eventName, properties);
    } catch (error) {
      console.error('Failed to track Mixpanel event:', error);
    }
  }
};

/**
 * Identify user with Mixpanel
 */
export const identifyUser = (
  userId: string,
  properties?: Record<string, any>
) => {
  const mp = getMixpanelInstance();
  if (mp) {
    try {
      mp.identify(userId);
      if (properties) {
        mp.people.set(properties);
      }
      console.log('Mixpanel user identified:', userId);
    } catch (error) {
      console.error('Failed to identify Mixpanel user:', error);
    }
  }
};

/**
 * Set user properties
 */
export const setUserProperties = (properties: Record<string, any>) => {
  const mp = getMixpanelInstance();
  if (mp) {
    try {
      mp.people.set(properties);
      console.log('Mixpanel user properties set:', properties);
    } catch (error) {
      console.error('Failed to set Mixpanel user properties:', error);
    }
  }
};

/**
 * Track page view
 */
export const trackPageView = (pageName?: string) => {
  const mp = getMixpanelInstance();
  if (mp) {
    try {
      mp.track('Page View', {
        page_name:
          pageName ||
          (typeof window !== 'undefined'
            ? window.location.pathname
            : 'unknown'),
        page_url:
          typeof window !== 'undefined' ? window.location.href : undefined,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Failed to track page view:', error);
    }
  }
};
