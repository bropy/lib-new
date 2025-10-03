'use client';

import { FC, useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import {
  Card,
  CardBody,
  Image,
  Chip,
  Button,
  Divider,
  Spinner,
} from '@heroui/react';
import { ArrowLeft } from 'lucide-react';

/**
 * Book data interface
 */
interface IBookData {
  readonly title: string;
  readonly authors?: string[];
  readonly description?: string | { value: string };
  readonly cover?: string;
  readonly publish_date?: string;
  readonly publishers?: string[];
  readonly subjects?: string[];
}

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
  const [book, setBook] = useState<IBookData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookData = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log('Fetching book data for slug:', slug);

        // Try to fetch from Open Library API with proper path
        let apiUrl = `https://openlibrary.org/${slug}.json`;

        // If slug doesn't start with '/', add the appropriate prefix
        if (!slug.startsWith('/')) {
          // Check if it's a work ID (starts with OL and ends with W)
          if (slug.match(/^OL\d+W$/)) {
            apiUrl = `https://openlibrary.org/works/${slug}.json`;
          } else {
            // Assume it's an edition ID
            apiUrl = `https://openlibrary.org/books/${slug}.json`;
          }
        }

        console.log('API URL:', apiUrl);
        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Raw API data:', data);

        // Transform the data to our format
        const bookData: IBookData = {
          title: data.title || 'Unknown Title',
          authors:
            data.authors?.map(
              (author: { name?: string; key?: string }) =>
                author.name || author.key
            ) || [],
          description: data.description || data.notes,
          cover: data.covers?.[0]
            ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
            : '/placeholder-book.svg',
          publish_date: data.publish_date || data.first_publish_date,
          publishers: data.publishers || [],
          subjects: data.subjects || [],
        };

        setBook(bookData);
      } catch (err) {
        console.error('Error fetching book:', err);
        setError(
          err instanceof Error ? err.message : 'Failed to fetch book data'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookData();
  }, [slug]);

  if (loading) {
    return (
      <div className='flex justify-center items-center min-h-[400px]'>
        <Spinner size='lg' />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] space-y-4'>
        <h2 className='text-2xl font-bold text-foreground'>{t('notFound')}</h2>
        <p className='text-default-500'>
          {error ? `Error: ${error}` : `No book data found for slug: ${slug}`}
        </p>
        <div className='bg-gray-100 p-4 rounded-lg max-w-md'>
          <h3 className='font-bold mb-2'>Debug Info:</h3>
          <p>
            <strong>Slug:</strong> {slug}
          </p>
          <p>
            <strong>Error:</strong> {error || 'None'}
          </p>
          <p>
            <strong>Book Data:</strong> {book ? 'Found' : 'Not found'}
          </p>
        </div>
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

  // return
  return (
    <div className='space-y-6'>
      <Button
        variant='bordered'
        startContent={<ArrowLeft className='w-4 h-4' />}
        onPress={() => router.push('/')}
        className='mb-4'
      >
        {t('backToHome')}
      </Button>

      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='flex justify-center lg:justify-start'>
              <Image
                src={book.cover || '/placeholder-book.svg'}
                alt={book.title}
                className='w-full max-w-sm h-auto object-cover rounded-lg shadow-lg'
                fallbackSrc='/placeholder-book.svg'
              />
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
                      {book.authors.map((author: string, index: number) => (
                        <Chip
                          key={index}
                          variant='flat'
                          color='primary'
                          className='text-sm'
                        >
                          {author}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Divider />

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {book.publish_date && (
                  <div>
                    <h4 className='font-semibold text-foreground mb-1'>
                      {t('published')}:
                    </h4>
                    <p className='text-default-600'>{book.publish_date}</p>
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
                      : (book.description as { value: string })?.value ||
                        String(book.description)}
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
