'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import {
  Card,
  CardBody,
  CardHeader,
  Image,
  Button,
  Divider,
} from '@heroui/react';
import { EyeOff, ExternalLink } from 'lucide-react';
import { useWatchedBooksStore } from '@/app/shared/store/watched-books.store';

// component
export const WatchedBooksComponent: FC = () => {
  const t = useTranslations('home');
  const router = useRouter();
  const { getWatchedBooks, removeWatchedBook } = useWatchedBooksStore();

  const watchedBooks = getWatchedBooks();

  const handleBookClick = (bookId: string) => {
    router.push(`/book/${bookId}`);
  };

  const handleRemoveBook = (bookId: string, e: any) => {
    e.stopPropagation();
    removeWatchedBook(bookId);
  };

  if (watchedBooks.length === 0) {
    return (
      <div className='space-y-6'>
        <div className='flex justify-between items-center'>
          <div>
            <h2 className='text-3xl font-bold text-foreground'>
              {t('watchedBooks')}
            </h2>
            <p className='text-default-500 mt-1'>{t('watchedBooksSubtitle')}</p>
          </div>
        </div>

        <Divider />

        <Card>
          <CardBody className='text-center py-12'>
            <EyeOff className='w-16 h-16 text-default-300 mx-auto mb-4' />
            <h3 className='text-xl font-semibold text-foreground mb-2'>
              {t('noHistoryYet')}
            </h3>
            <p className='text-default-500'>{t('noHistoryDescription')}</p>
          </CardBody>
        </Card>
      </div>
    );
  }

  // return
  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <div>
          <h2 className='text-3xl font-bold text-foreground'>
            {t('watchedBooks')} ({watchedBooks.length})
          </h2>
          <p className='text-default-500 mt-1'>{t('watchedBooksSubtitle')}</p>
        </div>
      </div>

      <Divider />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {watchedBooks.map(book => (
          <Card
            key={book.id}
            className='w-full h-full hover:scale-105 transition-transform duration-200 cursor-pointer'
            isPressable
            shadow='sm'
            onPress={() => handleBookClick(book.id)}
          >
            <CardHeader className='p-0 overflow-hidden'>
              <Image
                src={book.cover || '/placeholder-book.svg'}
                alt={book.title}
                className='w-full h-48 object-cover'
                fallbackSrc='/placeholder-book.svg'
                radius='lg'
              />
            </CardHeader>
            <CardBody className='p-4 space-y-3'>
              <div>
                <h3 className='font-bold text-lg line-clamp-2 mb-1 text-foreground'>
                  {book.title}
                </h3>
                {book.author && (
                  <p className='text-sm text-default-600'>by {book.author}</p>
                )}
              </div>

              <div className='flex justify-between items-center'>
                <span className='text-xs text-default-500'>
                  {new Date(book.watchedAt).toLocaleDateString()}
                </span>
                <Button
                  size='sm'
                  variant='light'
                  color='danger'
                  startContent={<EyeOff className='w-3 h-3' />}
                  onPress={e => handleRemoveBook(book.id, e as any)}
                >
                  Remove
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
};
