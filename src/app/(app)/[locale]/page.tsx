import { setRequestLocale } from 'next-intl/server';
import { type FC } from 'react';

import { HydrationBoundary } from '@tanstack/react-query';
import { dehydrate } from '@tanstack/react-query';

import { HomeModule } from '@/app/modules/home';
import { getQueryClient } from '@/pkg/libraries/rest-api';
import { openLibraryService } from '@/pkg/libraries/rest-api/service';

// cache
export const revalidate = 300; // 5 minutes

// Generate static params for all locales
export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'de' }];
}

// interface
interface IProps {
  params: Promise<{ locale: string }>;
}

// component
const Page: FC<Readonly<IProps>> = async props => {
  const { locale } = await props.params;

  setRequestLocale(locale);

  const clientQuery = getQueryClient();

  // Fetch trending books data at build time for SSG
  const trendingBooks = await openLibraryService.getTrendingBooks(10);

  // Prefetch trending books data for SSR
  await clientQuery.prefetchQuery({
    queryKey: ['trending-books'],
    queryFn: () => openLibraryService.getTrendingBooks(10),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // return
  return (
    <HydrationBoundary state={dehydrate(clientQuery)}>
      <HomeModule initialTrendingBooks={trendingBooks} />
    </HydrationBoundary>
  );
};

export default Page;
