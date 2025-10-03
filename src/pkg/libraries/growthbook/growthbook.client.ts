import { GrowthBook } from '@growthbook/growthbook-react';

/**
 * GrowthBook client configuration
 */
export const createGrowthBookClient = () => {
  const gb = new GrowthBook({
    apiHost:
      process.env.NEXT_PUBLIC_GROWTHBOOK_API_HOST ||
      'https://cdn.growthbook.io',
    clientKey: process.env.NEXT_PUBLIC_GROWTHBOOK_CLIENT_KEY || '',
    enableDevMode: process.env.NODE_ENV === 'development',
  });

  return gb;
};

/**
 * Initialize GrowthBook with user attributes
 */
export const initializeGrowthBook = async (
  userId?: string,
  attributes?: Record<string, any>
) => {
  const gb = createGrowthBookClient();

  // Set user attributes
  gb.setAttributes({
    id: userId,
    loggedIn: !!userId,
    ...attributes,
  });

  // Load features
  await gb.loadFeatures();

  return gb;
};
