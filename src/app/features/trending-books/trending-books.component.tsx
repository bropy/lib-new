'use client';

import { FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import {
  Card,
  CardBody,
  CardHeader,
  Image,
  Chip,
  Button,
  Divider,
} from '@heroui/react';
import {
  openLibraryService,
  type OpenLibraryBook,
} from '@/pkg/libraries/rest-api/service';

/**
 * Props interface for BookCard component
 */
interface IBookCardProps {
  readonly book: OpenLibraryBook;
}

/**
 * Props interface for TrendingBooksComponent
 */
interface ITrendingBooksProps {
  readonly className?: string;
  readonly initialData?: OpenLibraryBook[];
}

const QUERY_KEYS = {
  trendingBooks: ['trending-books'] as const,
};

/**
 * Trending books component displaying popular books with refresh functionality
 */
export const TrendingBooksComponent: FC<ITrendingBooksProps> = ({
  initialData,
}) => {
  const t = useTranslations('home');
  const { data: books, refetch } = useQuery({
    queryKey: QUERY_KEYS.trendingBooks,
    queryFn: () => openLibraryService.getTrendingBooks(10),
    initialData: initialData, // Use SSG data as initial data
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  if (!books || books.length === 0) {
    return null;
  }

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

/**
 * Book card component displaying individual book information
 */
const BookCard: FC<IBookCardProps> = ({ book }) => {
  const router = useRouter();
  const coverUrl = book.cover_i
    ? openLibraryService.getCoverUrl(book.cover_i, 'M')
    : '/placeholder-book.svg';

  const handleBookClick = () => {
    const workId = book.key.split('/').pop();
    if (workId) {
      router.push(`/book/${workId}`);
    }
  };

  return (
    <Card
      className='w-full h-full hover:scale-105 transition-transform duration-200 cursor-pointer'
      isPressable
      shadow='sm'
      onPress={handleBookClick}
    >
      <CardHeader className='p-0 overflow-hidden'>
        <Image
          src={coverUrl}
          alt={book.title}
          className='w-full h-64 object-cover'
          fallbackSrc='/placeholder-book.svg'
          radius='lg'
        />
      </CardHeader>
      <CardBody className='p-4 space-y-3'>
        <div>
          <h3 className='font-bold text-lg line-clamp-2 mb-1 text-foreground'>
            {book.title}
          </h3>

          {book.author_name && book.author_name.length > 0 && (
            <p className='text-sm text-default-600'>
              by {book.author_name.slice(0, 2).join(', ')}
              {book.author_name.length > 2 && '...'}
            </p>
          )}
        </div>

        <div className='flex flex-wrap gap-2'>
          {book.first_publish_year && (
            <Chip size='sm' variant='flat' color='primary' className='text-xs'>
              {book.first_publish_year}
            </Chip>
          )}

          {book.ratings_average && (
            <Chip size='sm' variant='flat' color='warning' className='text-xs'>
              ⭐ {book.ratings_average.toFixed(1)}
            </Chip>
          )}
        </div>

        {book.subject && book.subject.length > 0 && (
          <div className='flex flex-wrap gap-1'>
            {book.subject.slice(0, 2).map((subject, index) => (
              <Chip
                key={index}
                size='sm'
                variant='dot'
                color='default'
                className='text-xs'
              >
                {subject}
              </Chip>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
};
