import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import {
  bookService,
  BookData,
  BookSearchResult,
} from '@/pkg/libraries/rest-api/service/book.service';

// Query keys
export const bookQueryKeys = {
  all: ['books'] as const,
  details: (slug: string) => [...bookQueryKeys.all, 'details', slug] as const,
  trending: () => [...bookQueryKeys.all, 'trending'] as const,
  search: (query: string, limit: number) =>
    [...bookQueryKeys.all, 'search', query, limit] as const,
  byIsbn: (isbn: string) => [...bookQueryKeys.all, 'isbn', isbn] as const,
};

/**
 * Hook to fetch book details by slug
 */
export function useBookDetails(
  slug: string,
  initialData?: BookData,
  options?: Omit<UseQueryOptions<BookData | null>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: bookQueryKeys.details(slug),
    queryFn: () => bookService.getBookDetails(slug),
    initialData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    ...options,
  });
}

/**
 * Hook to fetch trending books
 */
export function useTrendingBooks(
  limit: number = 10,
  initialData?: BookSearchResult[],
  options?: Omit<UseQueryOptions<BookSearchResult[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: bookQueryKeys.trending(),
    queryFn: () => bookService.getTrendingBooks(limit),
    initialData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    ...options,
  });
}

/**
 * Hook to search books
 */
export function useBookSearch(
  query: string,
  limit: number = 10,
  options?: Omit<UseQueryOptions<BookSearchResult[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: bookQueryKeys.search(query, limit),
    queryFn: () => bookService.searchBooks(query, limit),
    enabled: query.length > 0,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}

/**
 * Hook to fetch book by ISBN
 */
export function useBookByIsbn(
  isbn: string,
  options?: Omit<
    UseQueryOptions<BookSearchResult | null>,
    'queryKey' | 'queryFn'
  >
) {
  return useQuery({
    queryKey: bookQueryKeys.byIsbn(isbn),
    queryFn: () => bookService.getBookByIsbn(isbn),
    enabled: isbn.length > 0,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    ...options,
  });
}
