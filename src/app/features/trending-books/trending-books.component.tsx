'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Divider } from '@heroui/react';
import { useTrendingBooks } from '@/app/shared/hooks/use-book-queries';
import { BookSearchResult } from '@/pkg/libraries/rest-api/service';
import { BookCard } from './book-card.component';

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
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <div>
          <h2 className='text-3xl font-bold text-foreground'>
            {t('trendingBooks')}
          </h2>
          <p className='text-default-500 mt-1'>{t('trendingBooksSubtitle')}</p>
        </div>
        <Button
          size='sm'
          variant='bordered'
          color='primary'
          onPress={() => refetch()}
        >
          {t('refresh')}
        </Button>
      </div>

      <Divider />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6'>
        {books.map(book => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
};
