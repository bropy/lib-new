import { create } from 'zustand';

export interface WatchedBook {
  id: string;
  title: string;
  author?: string;
  cover?: string;
  watchedAt: string;
}

interface WatchedBooksState {
  books: WatchedBook[];
  addBook: (book: Omit<WatchedBook, 'watchedAt'>) => void;
  removeBook: (bookId: string) => void;
  isBookWatched: (bookId: string) => boolean;
  clearAll: () => void;
}

export const useWatchedBooksStore = create<WatchedBooksState>((set, get) => ({
  books: [],

  addBook: book => {
    set(state => {
      const existingBook = state.books.find(b => b.id === book.id);
      if (existingBook) {
        return state;
      }
      return {
        books: [
          ...state.books,
          {
            ...book,
            watchedAt: new Date().toISOString(),
          },
        ],
      };
    });
  },

  removeBook: bookId => {
    set(state => ({
      books: state.books.filter(book => book.id !== bookId),
    }));
  },

  isBookWatched: bookId => {
    const state = get();
    return state.books.some(book => book.id === bookId);
  },

  clearAll: () => {
    set({ books: [] });
  },
}));