'use client';

import { FC, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import {
  Card,
  CardBody,
  Image,
  Chip,
  Button,
  Divider,
  Skeleton,
} from '@heroui/react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';
import { openLibraryService } from '@/pkg/libraries/rest-api/service';
import { BookWatchButton } from '@/app/features/book-watch-button';
import { BookComments } from '@/app/features/book-comments';
import { trackEvent } from '@/pkg/libraries/analytics';
import { useBookDetails } from '@/app/shared/hooks/use-book-queries';
import { BookData } from '@/pkg/libraries/rest-api/service';
import { ContainerComponent } from '../../shared/ui/container';

// interface
interface IProps {
  readonly slug: string;
  readonly initialData?: BookData;
}

// component
export const BookDetailsComponent: FC<IProps> = ({ slug, initialData }) => {
  const t = useTranslations('book');
  const router = useRouter();

  useEffect(() => {
    trackEvent('Book Details Viewed', {
      book_slug: slug,
      has_initial_data: !!initialData,
    });
  }, [slug, initialData]);

  const {
    data: book,
    isLoading,
    error,
    refetch,
  } = useBookDetails(slug, initialData);

  // return
  if (isLoading) {
    return <BookDetailsSkeleton />;
  }

  // return
  if (error) {
    console.error('Error loading book:', error);

    Sentry.captureException(error, {
      tags: {
        component: 'BookDetails',
        action: 'loadBook',
        slug,
      },
      extra: {
        slug,
        hasInitialData: !!initialData,
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
      },
    });

    return (
      <ContainerComponent>
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-2xl font-bold text-foreground'>{t('notFound')}</h2>
        <p className='text-default-500'>
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <div className='flex gap-4'>
          <Button
            color='primary'
            variant='bordered'
            startContent={<RefreshCw className='w-4 h-4' />}
            onPress={() => {
              Sentry.addBreadcrumb({
                message: 'User retried book loading',
                category: 'user_action',
                data: { slug },
                level: 'info',
              });
              refetch();
            }}
          >
            Retry
          </Button>
          <Button
            color='primary'
            startContent={<ArrowLeft className='w-4 h-4' />}
            onPress={() => {
              Sentry.addBreadcrumb({
                message: 'User navigated back to home from error state',
                category: 'user_action',
                data: { slug },
                level: 'info',
              });
              router.push('/');
            }}
          >
            {t('backToHome')}
          </Button>
        </div>
        </div>
      </ContainerComponent>
      
    );
  }

  if (!book) {
    Sentry.captureMessage('Book data not found', {
      level: 'warning',
      tags: {
        component: 'BookDetails',
        action: 'bookNotFound',
        slug,
      },
      extra: {
        slug,
        isLoading,
        hasError: !!error,
        errorMessage: error ? String(error) : 'None',
        hasInitialData: !!initialData,
      },
    });

    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-2xl font-bold text-foreground'>{t('notFound')}</h2>
        <p className='text-default-500'>No book data found for slug: {slug}</p>
        <div className='bg-gray-100 p-4 rounded-lg max-w-md'>
          <h3 className='font-bold mb-2'>Debug Info:</h3>
          <p>
            <strong>Slug:</strong> {slug}
          </p>
          <p>
            <strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}
          </p>
          <p>
            <strong>Error:</strong> {error ? String(error) : 'None'}
          </p>
        </div>
        <div className='flex gap-4'>
          <Button
            color='primary'
            variant='bordered'
            startContent={<RefreshCw className='w-4 h-4' />}
            onPress={() => {
              Sentry.addBreadcrumb({
                message: 'User retried book loading from not found state',
                category: 'user_action',
                data: { slug },
                level: 'info',
              });
              refetch();
            }}
          >
            Retry
          </Button>
          <Button
            color='primary'
            startContent={<ArrowLeft className='w-4 h-4' />}
            onPress={() => {
              Sentry.addBreadcrumb({
                message: 'User navigated back to home from not found state',
                category: 'user_action',
                data: { slug },
                level: 'info',
              });
              router.push('/');
            }}
          >
            {t('backToHome')}
          </Button>
        </div>
      </div>
    );
  }

  // return
  return (
    <ContainerComponent>
    <div className='space-y-6'>
      <div className='flex justify-between items-center mb-4'>
        <div className='flex gap-2'>
          <Button
            variant='bordered'
            startContent={<ArrowLeft className='w-4 h-4' />}
            onPress={() => {
              trackEvent('Back to Home Clicked', {
                from_page: 'book_details',
                book_slug: slug,
              });
              router.push('/');
            }}
          >
            {t('backToHome')}
          </Button>
          <Button
            variant='light'
            startContent={<RefreshCw className='w-4 h-4' />}
            onPress={() => refetch()}
            size='sm'
          >
            Refresh
          </Button>
        </div>

        <BookWatchButton
          bookId={slug}
          bookTitle={book.title}
          bookAuthor={book.authors?.[0]?.author.key
            .split('/')
            .pop()
            ?.replace(/_/g, ' ')}
          bookCover={
            book.covers?.[0]
              ? openLibraryService.getCoverUrl(book.covers[0], 'M')
              : undefined
          }
        />
      </div>

      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='flex justify-center lg:justify-start'>
              <div className='relative'>
                <Image
                  src={
                    book.covers?.[0]
                      ? openLibraryService.getCoverUrl(book.covers[0], 'L')
                      : '/placeholder-book.svg'
                  }
                  alt={book.title}
                  className='w-full max-w-sm h-auto object-cover rounded-lg shadow-lg'
                  fallbackSrc='/placeholder-book.svg'
                />
              </div>
            </div>

            <div className='lg:col-span-2 space-y-6'>
              <div>
                <h1 className='text-4xl font-bold text-foreground mb-2'>
                  {book.title}
                </h1>

                {book.authors && book.authors.length > 0 && (
                  <div className='space-y-2'>
                    <h3 className='text-lg font-semibold text-foreground'>
                      {t('author')}:
                    </h3>
                    <div className='flex flex-wrap gap-2'>
                      {book.authors.map(
                        (
                          author: { author: { key: string } },
                          index: number
                        ) => (
                          <Chip
                            key={index}
                            variant='flat'
                            color='primary'
                            className='text-sm'
                          >
                            {author.author.key
                              .split('/')
                              .pop()
                              ?.replace(/_/g, ' ')}
                          </Chip>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Divider />

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {book.first_publish_date && (
                  <div>
                    <h4 className='font-semibold text-foreground mb-1'>
                      {t('published')}:
                    </h4>
                    <p className='text-default-600'>
                      {book.first_publish_date}
                    </p>
                  </div>
                )}

                {book.publishers && book.publishers.length > 0 && (
                  <div>
                    <h4 className='font-semibold text-foreground mb-1'>
                      {t('publisher')}:
                    </h4>
                    <p className='text-default-600'>
                      {book.publishers.join(', ')}
                    </p>
                  </div>
                )}

                {book.languages && book.languages.length > 0 && (
                  <div>
                    <h4 className='font-semibold text-foreground mb-1'>
                      {t('language')}:
                    </h4>
                    <p className='text-default-600'>
                      {book.languages
                        .map((lang: { key: string }) =>
                          lang.key.split('/').pop()
                        )
                        .join(', ')}
                    </p>
                  </div>
                )}
              </div>

              {book.subjects && book.subjects.length > 0 && (
                <div>
                  <h4 className='font-semibold text-foreground mb-3'>
                    {t('subjects')}:
                  </h4>
                  <div className='flex flex-wrap gap-2'>
                    {book.subjects
                      .slice(0, 10)
                      .map((subject: string, index: number) => (
                        <Chip
                          key={index}
                          variant='dot'
                          color='default'
                          className='text-sm'
                        >
                          {subject}
                        </Chip>
                      ))}
                    {book.subjects.length > 10 && (
                      <Chip variant='flat' color='default' className='text-sm'>
                        +{book.subjects.length - 10} {t('moreSubjects')}
                      </Chip>
                    )}
                  </div>
                </div>
              )}

              {book.description && (
                <div>
                  <h4 className='font-semibold text-foreground mb-3'>
                    {t('description')}:
                  </h4>
                  <div className='prose prose-sm max-w-none text-default-600'>
                    {typeof book.description === 'string'
                      ? book.description
                      : book.description.value}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardBody>
      </Card>

      <div className='mt-8'>
        <BookComments bookId={slug} />
      </div>
    </div>
    </ContainerComponent>
  );
};

// component
const BookDetailsSkeleton: FC = () => {
  return (
    <div className='space-y-6'>
      <Skeleton className='w-32 h-10 rounded-lg' />

      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='flex justify-center lg:justify-start'>
              <Skeleton className='w-full max-w-sm h-96 rounded-lg' />
            </div>

            <div className='lg:col-span-2 space-y-6'>
              <div className='space-y-3'>
                <Skeleton className='w-3/4 h-12 rounded-lg' />
                <Skeleton className='w-1/2 h-6 rounded-lg' />
              </div>

              <Divider />

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <Skeleton className='w-full h-16 rounded-lg' />
                <Skeleton className='w-full h-16 rounded-lg' />
                <Skeleton className='w-full h-16 rounded-lg' />
              </div>

              <Skeleton className='w-full h-24 rounded-lg' />
              <Skeleton className='w-full h-32 rounded-lg' />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
