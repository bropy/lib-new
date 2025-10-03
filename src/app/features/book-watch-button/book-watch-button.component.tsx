'use client';

import { FC } from 'react';
import { Button } from '@heroui/react';
import { useTranslations } from 'next-intl';
import { useWatchedBooksStore } from '@/app/shared/store/watched-books.store';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Props interface for BookWatchButton component
 */
interface IBookWatchButtonProps {
  readonly bookId: string;
  readonly bookTitle: string;
  readonly bookAuthor?: string;
  readonly bookCover?: string;
}

/**
 * Book watch button component for marking books as watched/unwatched
 */
export const BookWatchButton: FC<IBookWatchButtonProps> = ({
  bookId,
  bookTitle,
  bookAuthor,
  bookCover,
}) => {
  const t = useTranslations('book');
  const { isWatched, addWatchedBook, removeWatchedBook } =
    useWatchedBooksStore();

  const watched = isWatched(bookId);

  const handleToggleWatch = () => {
    if (watched) {
      removeWatchedBook(bookId);
    } else {
      addWatchedBook({
        id: bookId,
        title: bookTitle,
        author: bookAuthor,
        cover: bookCover,
      });
    }
  };

  return (
    <Button
      color={watched ? 'success' : 'default'}
      variant={watched ? 'solid' : 'bordered'}
      startContent={
        watched ? <Eye className='w-4 h-4' /> : <EyeOff className='w-4 h-4' />
      }
      onPress={handleToggleWatch}
      className='min-w-32'
    >
      {watched ? t('watched') : t('markAsWatched')}
    </Button>
  );
};
