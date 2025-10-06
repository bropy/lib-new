'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@heroui/react';
import { useTrendingBooks } from '@/app/shared/hooks/use-book-queries';
import { BookSearchResult } from '@/pkg/libraries/rest-api/service';
import { BookCard } from '../book-card.component';

// interface
interface IProps {
  readonly initialData?: BookSearchResult[];
}

// component
export const TrendingBooksComponent: FC<IProps> = (props: IProps) => {
  const { initialData } = props;
  const t = useTranslations('home');
  const { data: books, refetch } = useTrendingBooks(10, initialData);

  if (!books || books.length === 0) {
    return null;
  }

  // return
  return (
    <div className='space-y-8'>
      <div className='flex justify-between items-center'>
        <div className='space-y-2'>
          <h2 className='text-4xl font-light text-pastel-text-purple tracking-wide'>
            {t('trendingBooks')}
          </h2>
          <p className='text-pastel-text-blue/70 text-lg font-light'>
            {t('trendingBooksSubtitle')}
          </p>
        </div>
        <Button
          size='md'
          variant='flat'
          className='bg-pastel-purple text-pastel-text-purple hover:bg-pastel-purple/80 transition-all duration-300 font-medium px-6 py-2 rounded-full'
          onPress={() => refetch()}
        >
          {t('refresh')}
        </Button>
      </div>

      <div className='h-px bg-gradient-to-r from-transparent via-pastel-blue to-transparent'></div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8'>
        {books.map(book => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
};
