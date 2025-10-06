'use client';

import { FC } from 'react';
import { Button } from '@heroui/react';
import { useTranslations } from 'next-intl';
import { useWatchedBooksStore } from '@/app/shared/store/watched-books.store';
import { Eye, EyeOff } from 'lucide-react';

// interface
interface IProps {
  readonly bookId: string;
  readonly bookTitle: string;
  readonly bookAuthor?: string;
  readonly bookCover?: string;
}

// component
export const BookWatchButton: FC<IProps> = (props: IProps) => {
  const { bookId, bookTitle, bookAuthor, bookCover } = props;
  const t = useTranslations('book');
  const { isBookWatched, addBook, removeBook } = useWatchedBooksStore();
  const watched = isBookWatched(bookId);

  const handleToggleWatch = () => {
    if (watched) {
      removeBook(bookId);
    } else {
      addBook({
        id: bookId,
        title: bookTitle,
        author: bookAuthor,
        cover: bookCover,
      });
    }
  };

  // return
  return (
    <Button
      variant='flat'
      className={`min-w-32 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
        watched
          ? 'bg-pastel-green text-pastel-text-green hover:bg-pastel-green/80'
          : 'bg-pastel-blue text-pastel-text-blue hover:bg-pastel-blue/80'
      }`}
      startContent={
        watched ? <Eye className='w-4 h-4' /> : <EyeOff className='w-4 h-4' />
      }
      onPress={handleToggleWatch}
    >
      {watched ? t('watched') : t('markAsWatched')}
    </Button>
  );
};
