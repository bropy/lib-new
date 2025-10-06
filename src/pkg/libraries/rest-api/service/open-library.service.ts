import { OpenLibraryFetcher } from '../fetcher/rest-api.fetcher';

export interface OpenLibraryBook {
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

export interface OpenLibrarySearchResponse {
  numFound: number;
  start: number;
  numFoundExact: boolean;
  docs: OpenLibraryBook[];
}

export interface OpenLibraryWorkDetails {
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

export interface OpenLibraryEditionDetails {
  key: string;
  title: string;
  works?: Array<{ key: string }>;
  authors?: Array<{ key: string }>;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  publish_date?: string;
  publishers?: string[];
  languages?: Array<{ key: string }>;
  type?: { key: string };
}

export const openLibraryService = {
  async searchBooks(
    query: string,
    limit: number = 10
  ): Promise<OpenLibraryBook[]> {
    try {
      const response = await OpenLibraryFetcher.get('search.json', {
        searchParams: {
          q: query,
          limit: limit.toString(),
          fields:
            'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
        },
      }).json<OpenLibrarySearchResponse>();

      return response.docs || [];
    } catch (error) {
      console.error('Error searching books:', error);
      return [];
    }
  },

  async getTrendingBooks(limit: number = 10): Promise<OpenLibraryBook[]> {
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
      return this.searchBooks('subject:fiction', limit);
    }
  },

  async getWorkDetails(workId: string): Promise<OpenLibraryWorkDetails | null> {
    try {
      const response = await OpenLibraryFetcher.get(
        `${workId}.json`
      ).json<OpenLibraryWorkDetails>();
      return response;
    } catch (error) {
      console.error('Error fetching work details:', error);
      return null;
    }
  },

  getCoverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  },

  async getBookByWorkId(
    workId: string
  ): Promise<OpenLibraryWorkDetails | null> {
    try {
      let workDetails = await this.getWorkDetails(workId);

      if (!workDetails) {
        console.log('Work ID not found, trying as edition ID:', workId);
        const editionDetails = await this.getEditionDetails(workId);
        if (
          editionDetails &&
          editionDetails.works &&
          editionDetails.works.length > 0
        ) {
          const actualWorkId = editionDetails.works[0].key;
          console.log('Found work ID from edition:', actualWorkId);
          workDetails = await this.getWorkDetails(actualWorkId);
        }
      }

      return workDetails;
    } catch (error) {
      console.error('Error fetching book by work ID:', error);
      return null;
    }
  },

  async getEditionDetails(
    editionId: string
  ): Promise<OpenLibraryEditionDetails | null> {
    try {
      const response = await OpenLibraryFetcher.get(
        `${editionId}.json`
      ).json<OpenLibraryEditionDetails>();
      return response;
    } catch (error) {
      console.error('Error fetching edition details:', error);
      return null;
    }
  },

  async getBookByIsbn(isbn: string): Promise<OpenLibraryBook | null> {
    try {
      const response = await OpenLibraryFetcher.get('search.json', {
        searchParams: {
          q: `isbn:${isbn}`,
          limit: '1',
          fields:
            'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
        },
      }).json<OpenLibrarySearchResponse>();

      return response.docs?.[0] || null;
    } catch (error) {
      console.error('Error fetching book by ISBN:', error);
      return null;
    }
  },
};
