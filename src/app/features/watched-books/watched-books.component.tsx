'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { Card, CardBody, CardHeader, Image, Button } from '@heroui/react';
import { EyeOff } from 'lucide-react';
import { useWatchedBooksStore } from '@/app/shared/store/watched-books.store';

// component
export const WatchedBooksComponent: FC = () => {
  const t = useTranslations('home');
  const router = useRouter();
  const { books, removeBook } = useWatchedBooksStore();

  const watchedBooks = books.sort(
    (a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime()
  );

  const handleBookClick = (bookId: string) => {
    router.push(`/book/${bookId}`);
  };

  const handleRemoveBook = (bookId: string, e: unknown) => {
    const event = e as { stopPropagation: () => void };
    event.stopPropagation();
    removeBook(bookId);
  };

  if (watchedBooks.length === 0) {
    return (
      <div className='space-y-8'>
        <div className='flex justify-between items-center'>
          <div className='space-y-2'>
            <h2 className='text-4xl font-light text-pastel-text-teal tracking-wide'>
              {t('watchedBooks')}
            </h2>
            <p className='text-pastel-text-blue/70 text-lg font-light'>
              {t('watchedBooksSubtitle')}
            </p>
          </div>
        </div>

        <div className='h-px bg-gradient-to-r from-transparent via-pastel-teal to-transparent'></div>

        <Card className='bg-gradient-to-br from-pastel-teal/20 to-pastel-cyan/20 border-0 backdrop-blur-sm'>
          <CardBody className='text-center py-16'>
            <EyeOff className='w-20 h-20 text-pastel-text-teal/60 mx-auto mb-6' />
            <h3 className='text-2xl font-light text-pastel-text-teal mb-3'>
              {t('noHistoryYet')}
            </h3>
            <p className='text-pastel-text-blue/70 text-lg font-light max-w-md mx-auto leading-relaxed'>
              {t('noHistoryDescription')}
            </p>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      <div className='flex justify-between items-center'>
        <div className='space-y-2'>
          <h2 className='text-4xl font-light text-pastel-text-teal tracking-wide'>
            {t('watchedBooks')} ({watchedBooks.length})
          </h2>
          <p className='text-pastel-text-blue/70 text-lg font-light'>
            {t('watchedBooksSubtitle')}
          </p>
        </div>
      </div>

      <div className='h-px bg-gradient-to-r from-transparent via-pastel-teal to-transparent'></div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
        {watchedBooks.map(book => (
          <Card
            key={book.id}
            className='w-full h-full hover:scale-105 transition-all duration-300 cursor-pointer bg-pastel-teal/30 border-0 backdrop-blur-sm'
            isPressable
            onPress={() => handleBookClick(book.id)}
          >
            <CardHeader className='p-0 overflow-hidden rounded-t-xl'>
              <Image
                src={book.cover || '/placeholder-book.svg'}
                alt={book.title}
                className='w-full h-48 object-cover'
                fallbackSrc='/placeholder-book.svg'
                radius='none'
              />
            </CardHeader>
            <CardBody className='p-6 space-y-4 bg-gradient-to-b from-pastel-teal/20 to-pastel-cyan/20'>
              <div className='space-y-2'>
                <h3 className='font-medium text-lg line-clamp-2 text-pastel-text-teal leading-relaxed'>
                  {book.title}
                </h3>
                {book.author && (
                  <p className='text-sm text-pastel-text-blue/80 font-light'>
                    by {book.author}
                  </p>
                )}
              </div>

              <div className='flex justify-between items-center'>
                <span className='text-xs text-pastel-text-blue/60 font-light'>
                  {new Date(book.watchedAt).toLocaleDateString()}
                </span>
                <Button
                  size='sm'
                  variant='flat'
                  className='bg-pastel-rose text-pastel-text-rose hover:bg-pastel-rose/80 transition-all duration-300 font-medium px-4 py-2 rounded-full'
                  startContent={<EyeOff className='w-3 h-3' />}
                  onPress={e => handleRemoveBook(book.id, e)}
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
