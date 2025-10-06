import { setRequestLocale } from 'next-intl/server';
import { type FC } from 'react';
import { notFound } from 'next/navigation';

import { HydrationBoundary } from '@tanstack/react-query';
import { dehydrate } from '@tanstack/react-query';

import { BookDetailsComponent } from '@/app/features/book-details/book-details.component';
import { bookService } from '@/pkg/libraries/rest-api/service';
import { getQueryClient } from '@/pkg/libraries/rest-api';
import {
  POPULAR_BOOK_IDS,
  BOOK_CACHE_REVALIDATE,
} from '@/app/shared/constants';
import { bookQueryKeys } from '@/app/shared/hooks/use-book-queries';

export const revalidate = BOOK_CACHE_REVALIDATE;

export async function generateStaticParams() {
  try {
    return POPULAR_BOOK_IDS.map(slug => ({
      slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Interface
interface IProps {
  params: Promise<{ locale: string; slug: string }>;
}

async function getBookData(slug: string) {
  try {
    console.log('Server-side fetching book data for slug:', slug);
    return await bookService.getBookDetails(slug);
  } catch (error) {
    console.error('Server-side error fetching book:', error);
    return null;
  }
}

// Component
const BookPage: FC<Readonly<IProps>> = async props => {
  const { locale, slug } = await props.params;

  setRequestLocale(locale);

  const clientQuery = getQueryClient();

  const bookData = await getBookData(slug);

  if (!bookData) {
    notFound();
  }

  await clientQuery.prefetchQuery({
    queryKey: bookQueryKeys.details(slug),
    queryFn: () => bookService.getBookDetails(slug),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // return
  return (
    <HydrationBoundary state={dehydrate(clientQuery)}>
      <BookDetailsComponent slug={slug} initialData={bookData} />
    </HydrationBoundary>
  );
};

export default BookPage;
