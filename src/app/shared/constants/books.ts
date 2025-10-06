/**
 * Popular book IDs for static generation
 */
export const POPULAR_BOOK_IDS = [
  'OL472549W', // The Great Gatsby
  'OL44080815W', // To Kill a Mockingbird
  'OL825361W', // 1984
  'OL825361W', // Pride and Prejudice
  'OL825361W', // The Catcher in the Rye
] as const;

/**
 * Book cache revalidation time in seconds
 */
export const BOOK_CACHE_REVALIDATE = 300; // 5 minutes
