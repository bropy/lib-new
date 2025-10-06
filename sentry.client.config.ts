import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,
  
  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
  
  replaysOnErrorSampleRate: process.env.NODE_ENV === 'development' ? 1.0 : 0.0,
  
  // Set sample rate for profiling
  profilesSampleRate: 1.0,
});
