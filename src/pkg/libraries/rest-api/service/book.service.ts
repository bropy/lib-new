import { OpenLibraryFetcher } from '../fetcher/rest-api.fetcher';

// Types for book data
export interface BookData {
  key: string;
  title: string;
  authors?: Array<{ author: { key: string } }>;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  first_publish_date?: string;
  publishers?: string[];
  languages?: Array<{ key: string }>;
  type?: { key: string };
}

export interface BookSearchResult {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
  publisher?: string[];
  language?: string[];
  subject?: string[];
  ratings_average?: number;
  ratings_count?: number;
}

export interface BookSearchResponse {
  numFound: number;
  start: number;
  numFoundExact: boolean;
  docs: BookSearchResult[];
}

export interface BookWorkDetails {
  key: string;
  title: string;
  authors?: Array<{
    author: {
      key: string;
    };
    type: {
      key: string;
    };
  }>;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  first_publish_date?: string;
  publishers?: string[];
  languages?: Array<{
    key: string;
  }>;
  type: {
    key: string;
  };
}

export interface BookEditionDetails {
  key: string;
  title: string;
  authors?: Array<{ key: string }>;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  publish_date?: string;
  publishers?: string[];
  languages?: Array<{ key: string }>;
  works?: Array<{ key: string }>;
  type?: { key: string };
}

/**
 * Book service for all book-related data fetching operations
 */
export class BookService {
  /**
   * Search for books
   */
  async searchBooks(
    query: string,
    limit: number = 10
  ): Promise<BookSearchResult[]> {
    try {
      const response = await OpenLibraryFetcher.get('search.json', {
        searchParams: {
          q: query,
          limit: limit.toString(),
          fields:
            'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
        },
      }).json<BookSearchResponse>();

      return response.docs || [];
    } catch (error) {
      console.error('Error searching books:', error);
      throw new Error('Failed to search books');
    }
  }

  /**
   * Get trending/popular books
   */
  async getTrendingBooks(limit: number = 10): Promise<BookSearchResult[]> {
    try {
      const popularQueries = [
        'subject:fiction',
        'subject:romance',
        'subject:mystery',
        'subject:science fiction',
        'subject:fantasy',
      ];

      const randomQuery =
        popularQueries[Math.floor(Math.random() * popularQueries.length)];
      return this.searchBooks(randomQuery, limit);
    } catch (error) {
      console.error('Error fetching trending books:', error);
      // Fallback to search for popular books
      return this.searchBooks('subject:fiction', limit);
    }
  }

  /**
   * Get book details by slug (handles both work and edition IDs)
   */
  async getBookDetails(slug: string): Promise<BookData | null> {
    try {
      console.log('BookService: Fetching book details for slug:', slug);

      // Check if it's a work ID (starts with OL and ends with W)
      if (slug.match(/^OL\d+W$/)) {
        console.log('BookService: Detected work ID, trying work details first');
        const workDetails = await this.getWorkDetails(slug);
        if (workDetails) {
          console.log('BookService: Found work details:', workDetails);
          return this.transformWorkToBookData(workDetails);
        }
      }

      // Try edition details first for other IDs
      const editionDetails = await this.getEditionDetails(slug);
      if (editionDetails && !editionDetails.error) {
        console.log('BookService: Found edition details:', editionDetails);
        return this.transformEditionToBookData(editionDetails);
      }

      // If edition failed, try work details
      const workDetails = await this.getWorkDetails(slug);
      if (workDetails) {
        console.log('BookService: Found work details:', workDetails);
        return this.transformWorkToBookData(workDetails);
      }

      console.log('BookService: No book details found for slug:', slug);
      return null;
    } catch (error) {
      console.error('BookService: Error fetching book details:', error);
      throw new Error('Failed to fetch book details');
    }
  }

  /**
   * Get work details by work ID
   */
  async getWorkDetails(workId: string): Promise<BookWorkDetails | null> {
    try {
      console.log('BookService: Fetching work details for:', workId);

      // Ensure work ID has proper format
      const formattedWorkId = workId.startsWith('/') ? workId : `/${workId}`;
      const apiPath = `works${formattedWorkId}.json`;

      console.log('BookService: API path:', apiPath);

      const response =
        await OpenLibraryFetcher.get(apiPath).json<BookWorkDetails>();

      // Check if response has error
      if (response && 'error' in response) {
        console.log('BookService: Work API returned error:', response);
        return null;
      }

      console.log('BookService: Work details found:', response);
      return response;
    } catch (error) {
      console.error('BookService: Error fetching work details:', error);
      return null;
    }
  }

  /**
   * Get edition details by edition ID
   */
  async getEditionDetails(
    editionId: string
  ): Promise<BookEditionDetails | null> {
    try {
      console.log('BookService: Fetching edition details for:', editionId);

      // Ensure edition ID has proper format
      const formattedEditionId = editionId.startsWith('/')
        ? editionId
        : `/${editionId}`;
      const apiPath = `books${formattedEditionId}.json`;

      console.log('BookService: Edition API path:', apiPath);

      const response =
        await OpenLibraryFetcher.get(apiPath).json<BookEditionDetails>();

      // Check if response has error
      if (response && 'error' in response) {
        console.log('BookService: Edition API returned error:', response);
        return null;
      }

      console.log('BookService: Edition details found:', response);
      return response;
    } catch (error) {
      console.error('BookService: Error fetching edition details:', error);
      return null;
    }
  }

  /**
   * Get book by ISBN
   */
  async getBookByIsbn(isbn: string): Promise<BookSearchResult | null> {
    try {
      const response = await OpenLibraryFetcher.get('search.json', {
        searchParams: {
          q: `isbn:${isbn}`,
          limit: '1',
          fields:
            'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
        },
      }).json<BookSearchResponse>();

      return response.docs?.[0] || null;
    } catch (error) {
      console.error('Error fetching book by ISBN:', error);
      return null;
    }
  }

  /**
   * Get book cover URL
   */
  getCoverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  }

  /**
   * Transform edition details to book data format
   */
  private transformEditionToBookData(edition: BookEditionDetails): BookData {
    return {
      key: edition.key,
      title: edition.title,
      authors: edition.authors?.map((author: { key: string }) => ({
        author: { key: author.key },
      })),
      description: edition.description,
      subjects: edition.subjects,
      covers: edition.covers,
      first_publish_date: edition.publish_date,
      publishers: edition.publishers,
      languages: edition.languages?.map((lang: string) => ({ key: lang })),
      type: { key: '/type/edition' },
    };
  }

  /**
   * Transform work details to book data format
   */
  private transformWorkToBookData(work: BookWorkDetails): BookData {
    return {
      key: work.key,
      title: work.title,
      authors: work.authors,
      description: work.description,
      subjects: work.subjects,
      covers: work.covers,
      first_publish_date: work.first_publish_date,
      publishers: work.publishers,
      languages: work.languages,
      type: work.type,
    };
  }
}

// Export singleton instance
export const bookService = new BookService();
