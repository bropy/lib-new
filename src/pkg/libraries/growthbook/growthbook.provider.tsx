'use client';

import { FC, ReactNode, useEffect, useState } from 'react';
import { GrowthBookProvider } from '@growthbook/growthbook-react';
import { createGrowthBookClient } from './growthbook.client';

/**
 * Props interface for GrowthBookProvider
 */
interface IGrowthBookProviderProps {
  readonly children: ReactNode;
  readonly userId?: string;
  readonly attributes?: Record<string, any>;
}

/**
 * GrowthBook provider component
 */
export const GrowthBookProviderWrapper: FC<IGrowthBookProviderProps> = ({
  children,
  userId,
  attributes,
}) => {
  const [gb, setGb] = useState(() => createGrowthBookClient());

  useEffect(() => {
    const initializeGB = async () => {
      const client = createGrowthBookClient();

      // Set user attributes
      client.setAttributes({
        id: userId,
        loggedIn: !!userId,
        ...attributes,
      });

      // Load features
      await client.loadFeatures();

      setGb(client);
    };

    initializeGB();
  }, [userId, attributes]);

  return <GrowthBookProvider growthbook={gb}>{children}</GrowthBookProvider>;
};
