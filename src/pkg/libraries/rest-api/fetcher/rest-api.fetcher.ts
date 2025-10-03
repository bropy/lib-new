import ky, { type KyInstance } from 'ky';

import { envClient } from '@/config/env';

// fetcher
export const restApiFetcher: KyInstance = ky.create({
  prefixUrl: `${envClient.NEXT_PUBLIC_CLIENT_API_URL}`,

  credentials: 'include',
  throwHttpErrors: false,
});

export const BookApiFetcher: KyInstance = ky.create({
  prefixUrl: `${envClient.NEXT_PUBLIC_CLIENT_API_URL}/work`,
  credentials: 'include',
  throwHttpErrors: false,
});

export const OpenLibraryFetcher: KyInstance = ky.create({
  prefixUrl: 'https://openlibrary.org',
  throwHttpErrors: false,
});
