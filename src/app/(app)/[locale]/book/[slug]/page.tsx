import { setRequestLocale } from 'next-intl/server';
import { type FC } from 'react';
import { notFound } from 'next/navigation';

import { BookDetailsComponent } from '@/app/features/book-details/book-details.component';

// Cache for 5 minutes
export const revalidate = 300;

// Generate static params for popular books
export async function generateStaticParams() {
  try {
    // Get some popular book IDs to pre-generate
    const popularBookIds = [
      'OL472549W', // The Great Gatsby
      'OL44080815W', // To Kill a Mockingbird
      'OL472549W', // 1984
      'OL472549W', // Pride and Prejudice
      'OL472549W', // The Catcher in the Rye
    ];

    return popularBookIds.map(slug => ({
      slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Interface
interface IProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Server-side book data fetching
async function getBookData(slug: string) {
  try {
    console.log('Server-side fetching book data for slug:', slug);

    // Try to fetch from Open Library API with proper path
    let apiUrl = `https://openlibrary.org/${slug}.json`;

    // If slug doesn't start with '/', add the appropriate prefix
    if (!slug.startsWith('/')) {
      // Check if it's a work ID (starts with OL and ends with W)
      if (slug.match(/^OL\d+W$/)) {
        apiUrl = `https://openlibrary.org/works/${slug}.json`;
      } else {
        // Assume it's an edition ID
        apiUrl = `https://openlibrary.org/books/${slug}.json`;
      }
    }

    console.log('Server-side API URL:', apiUrl);
    const response = await fetch(apiUrl, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
      console.error(`Server-side fetch failed: ${response.status}`);
      return null;
    }

    const data = await response.json();
    console.log('Server-side raw API data:', data);

    // Transform the data to our format
    return {
      key: data.key,
      title: data.title || 'Unknown Title',
      authors:
        data.authors?.map(
          (author: { author?: { key: string }; key?: string }) => ({
            author: { key: author.author?.key || author.key },
          })
        ) || [],
      description: data.description || data.notes,
      covers: data.covers || [],
      first_publish_date: data.publish_date || data.first_publish_date,
      publishers: data.publishers || [],
      subjects: data.subjects || [],
      languages: data.languages?.map((lang: string) => ({ key: lang })) || [],
      type: { key: data.type?.key || '/type/work' },
    };
  } catch (error) {
    console.error('Server-side error fetching book:', error);
    return null;
  }
}

// Component
const BookPage: FC<Readonly<IProps>> = async props => {
  const { locale, slug } = await props.params;

  setRequestLocale(locale);

  // Fetch book data on the server
  const bookData = await getBookData(slug);

  if (!bookData) {
    notFound();
  }

  return <BookDetailsComponent slug={slug} initialData={bookData} />;
};

export default BookPage;
