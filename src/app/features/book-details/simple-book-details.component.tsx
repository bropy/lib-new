'use client';

import { FC } from 'react';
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
import { ArrowLeft } from 'lucide-react';
import { useBookDetails } from '@/app/shared/hooks/use-book-queries';

/**
 * Props interface for SimpleBookDetailsComponent
 */
interface ISimpleBookDetailsProps {
  readonly slug: string;
}

/**
 * Simple book details component with basic book information display
 */
export const SimpleBookDetailsComponent: FC<ISimpleBookDetailsProps> = ({
  slug,
}) => {
  const t = useTranslations('book');
  const router = useRouter();

  const { data: book, isLoading, error } = useBookDetails(slug);

  if (isLoading) {
    return (
      <div className='flex justify-center items-center min-h-[400px]'>
        <Skeleton className='w-full max-w-4xl h-96 rounded-lg' />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-2xl font-bold text-foreground'>{t('notFound')}</h2>
        <p className='text-default-500'>
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <Button
          color='primary'
          startContent={<ArrowLeft className='w-4 h-4' />}
          onPress={() => router.push('/')}
        >
          {t('backToHome')}
        </Button>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center mb-4'>
        <Button
          variant='bordered'
          startContent={<ArrowLeft className='w-4 h-4' />}
          onPress={() => router.push('/')}
        >
          {t('backToHome')}
        </Button>
      </div>

      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='flex justify-center lg:justify-start'>
              <div className='relative'>
                <Image
                  src={
                    book.covers?.[0]
                      ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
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
                      {book.authors.map((author, index) => (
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
                      ))}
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
                        .map(lang => lang.key.split('/').pop())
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
                    {book.subjects.slice(0, 10).map((subject, index) => (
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
    </div>
  );
};
