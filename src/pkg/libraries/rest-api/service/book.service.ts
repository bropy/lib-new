import { OpenLibraryFetcher } from '../fetcher/rest-api.fetcher';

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
    author: { key: string };
    type: { key: string };
  }>;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  first_publish_date?: string;
  publishers?: string[];
  languages?: Array<{ key: string }>;
  type: { key: string };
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

export class BookService {
  async searchBooks(
    query: string,
    limit: number = 10
  ): Promise<BookSearchResult[]> {
    const response = await OpenLibraryFetcher.get('search.json', {
      searchParams: {
        q: query,
        limit: limit.toString(),
        fields:
          'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
      },
    }).json<BookSearchResponse>();

    return response.docs || [];
  }

  async getTrendingBooks(limit: number = 10): Promise<BookSearchResult[]> {
    const queries = [
      'subject:fiction',
      'subject:romance',
      'subject:mystery',
      'subject:science fiction',
      'subject:fantasy',
    ];
    const randomQuery = queries[Math.floor(Math.random() * queries.length)];
    return this.searchBooks(randomQuery, limit);
  }

  async getBookDetails(slug: string): Promise<BookData | null> {
    if (slug.match(/^OL\d+W$/)) {
      const workDetails = await this.getWorkDetails(slug);
      if (workDetails) return this.transformWorkToBookData(workDetails);
    }

    const editionDetails = await this.getEditionDetails(slug);
    if (editionDetails) {
      return this.transformEditionToBookData(editionDetails);
    }

    const workDetails = await this.getWorkDetails(slug);
    if (workDetails) return this.transformWorkToBookData(workDetails);

    return null;
  }

  async getWorkDetails(workId: string): Promise<BookWorkDetails | null> {
    const formattedWorkId = workId.startsWith('/') ? workId : `/${workId}`;
    const apiPath = `works${formattedWorkId}.json`;

    const response =
      await OpenLibraryFetcher.get(apiPath).json<BookWorkDetails>();
    return response && 'error' in response ? null : response;
  }

  async getEditionDetails(
    editionId: string
  ): Promise<BookEditionDetails | null> {
    const formattedEditionId = editionId.startsWith('/')
      ? editionId
      : `/${editionId}`;
    const apiPath = `books${formattedEditionId}.json`;

    const response =
      await OpenLibraryFetcher.get(apiPath).json<BookEditionDetails>();
    return response && 'error' in response ? null : response;
  }

  async getBookByIsbn(isbn: string): Promise<BookSearchResult | null> {
    const response = await OpenLibraryFetcher.get('search.json', {
      searchParams: {
        q: `isbn:${isbn}`,
        limit: '1',
        fields:
          'key,title,author_name,first_publish_year,cover_i,isbn,publisher,language,subject,ratings_average,ratings_count',
      },
    }).json<BookSearchResponse>();

    return response.docs?.[0] || null;
  }

  getCoverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  }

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
      languages: edition.languages,
      type: { key: '/type/edition' },
    };
  }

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

export const bookService = new BookService();
