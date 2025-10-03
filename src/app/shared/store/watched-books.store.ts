import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WatchedBook {
  id: string
  title: string
  author?: string
  cover?: string
  watchedAt: Date
}

interface WatchedBooksState {
  watchedBooks: WatchedBook[]
  addWatchedBook: (book: Omit<WatchedBook, 'watchedAt'>) => void
  removeWatchedBook: (bookId: string) => void
  isWatched: (bookId: string) => boolean
  getWatchedBooks: () => WatchedBook[]
}

export const useWatchedBooksStore = create<WatchedBooksState>()(
  persist(
    (set, get) => ({
      watchedBooks: [],
      
      addWatchedBook: (book) => {
        set((state) => ({
          watchedBooks: [
            ...state.watchedBooks.filter(b => b.id !== book.id),
            { ...book, watchedAt: new Date() }
          ]
        }))
      },
      
      removeWatchedBook: (bookId) => {
        set((state) => ({
          watchedBooks: state.watchedBooks.filter(b => b.id !== bookId)
        }))
      },
      
      isWatched: (bookId) => {
        return get().watchedBooks.some(b => b.id === bookId)
      },
      
      getWatchedBooks: () => {
        return get().watchedBooks.sort((a, b) => 
          new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime()
        )
      }
    }),
    {
      name: 'watched-books-storage',
      // Only persist the essential data
      partialize: (state) => ({ watchedBooks: state.watchedBooks })
    }
  )
)
