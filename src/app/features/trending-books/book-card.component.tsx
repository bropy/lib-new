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
      className='w-full h-full hover:scale-105 transition-all duration-300 cursor-pointer bg-pastel-blue/30 border-0 backdrop-blur-sm'
      isPressable
      onPress={handleBookClick}
    >
      <CardHeader className='p-0 overflow-hidden rounded-t-xl'>
        <Image
          src={coverUrl}
          alt={book.title}
          className='w-full h-64 object-cover'
          fallbackSrc='/placeholder-book.svg'
          radius='none'
        />
      </CardHeader>
      <CardBody className='p-6 space-y-4 bg-gradient-to-b from-pastel-blue/20 to-pastel-purple/20'>
        <div className='space-y-2'>
          <h3 className='font-medium text-lg line-clamp-2 text-pastel-text-indigo leading-relaxed'>
            {book.title}
          </h3>

          {book.author_name && book.author_name.length > 0 && (
            <p className='text-sm text-pastel-text-blue/80 font-light'>
              by {book.author_name.slice(0, 2).join(', ')}
              {book.author_name.length > 2 && '...'}
            </p>
          )}
        </div>

        <div className='flex flex-wrap gap-2'>
          {book.first_publish_year && (
            <Chip
              size='sm'
              variant='flat'
              className='bg-pastel-green text-pastel-text-green text-xs font-medium px-3 py-1 rounded-full'
            >
              {book.first_publish_year}
            </Chip>
          )}

          {book.ratings_average && (
            <Chip
              size='sm'
              variant='flat'
              className='bg-pastel-yellow text-pastel-text-yellow text-xs font-medium px-3 py-1 rounded-full'
            >
              ⭐ {book.ratings_average.toFixed(1)}
            </Chip>
          )}
        </div>

        {book.subject && book.subject.length > 0 && (
          <div className='flex flex-wrap gap-2'>
            {book.subject.slice(0, 2).map((subject, index) => (
              <Chip
                key={index}
                size='sm'
                variant='flat'
                className='bg-pastel-rose text-pastel-text-rose text-xs font-light px-3 py-1 rounded-full'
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
