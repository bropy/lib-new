'use client';

import { FC } from 'react';
import { useRouter } from '@/i18n/routing';
import { Card, CardBody, CardHeader, Image, Chip } from '@heroui/react';
import { openLibraryService } from '@/pkg/libraries/rest-api/service';
import { BookSearchResult } from '@/pkg/libraries/rest-api/service';

// interface
interface IProps {
  readonly book: BookSearchResult;
}

// component
export const BookCard: FC<IProps> = (props: IProps) => {
  const { book } = props;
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

  // return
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
