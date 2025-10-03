import mixpanel from 'mixpanel-browser';

/**
 * Initialize Mixpanel
 */
export const initializeMixpanel = () => {
  const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
  
  if (!token) {
    console.warn('Mixpanel token not found');
    return null;
  }

  mixpanel.init(token, {
    debug: process.env.NODE_ENV === 'development',
    track_pageview: true,
    persistence: 'localStorage',
  });

  return mixpanel;
};

/**
 * Track events with Mixpanel
 */
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  const mp = initializeMixpanel();
  if (mp) {
    mp.track(eventName, properties);
  }
};

/**
 * Identify user with Mixpanel
 */
export const identifyUser = (userId: string, properties?: Record<string, any>) => {
  const mp = initializeMixpanel();
  if (mp) {
    mp.identify(userId);
    if (properties) {
      mp.people.set(properties);
    }
  }
};

/**
 * Set user properties
 */
export const setUserProperties = (properties: Record<string, any>) => {
  const mp = initializeMixpanel();
  if (mp) {
    mp.people.set(properties);
  }
};
