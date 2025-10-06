'use client';

import { GrowthBook } from '@growthbook/growthbook-react';
import { envClient } from '@/config/env';

// component
export const createGrowthBookClient = () => {
  const gb = new GrowthBook({
    apiHost: envClient.NEXT_PUBLIC_GROWTHBOOK_API_HOST,
    clientKey: envClient.NEXT_PUBLIC_GROWTHBOOK_CLIENT_KEY,
    enableDevMode: process.env.NODE_ENV === 'development',
  });

  return gb;
};

// component
export const initializeGrowthBook = async (
  userId?: string,
  attributes?: Record<string, any>
) => {
  const gb = createGrowthBookClient();

  // set user attributes
  gb.setAttributes({
    id: userId,
    loggedIn: !!userId,
    ...attributes,
  });

  // load features
  await gb.loadFeatures();

  return gb;
};
