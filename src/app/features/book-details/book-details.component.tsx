'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from '@/i18n/routing'
import { 
  Card, 
  CardBody, 
  CardHeader, 
  Image, 
  Chip, 
  Button, 
  Divider,
  Spinner,
  Skeleton
} from '@heroui/react'
import { ArrowLeft } from 'lucide-react'
import { openLibraryService, type OpenLibraryWorkDetails } from '@/pkg/libraries/rest-api/service'
import { BookWatchButton } from '@/app/features/book-watch-button'
import { BookComments } from '@/app/features/book-comments'

// Query keys
const QUERY_KEYS = {
  bookDetails: (slug: string) => ['book-details', slug] as const,
}

// Component
interface BookDetailsComponentProps {
  slug: string
  initialData?: any
}

export const BookDetailsComponent = ({ slug, initialData }: BookDetailsComponentProps) => {
  const t = useTranslations('book')
  const locale = useLocale()
  const router = useRouter()

  const { data: book, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.bookDetails(slug),
    queryFn: async () => {
      // If we have initial data, return it immediately
      if (initialData) {
        console.log('Using initial data from SSR')
        return initialData
      }
      
      console.log('Client-side fetching book details for slug:', slug)
      
      try {
        // Try to get edition details first (more reliable)
        const editionDetails = await openLibraryService.getEditionDetails(slug)
        console.log('Edition details:', editionDetails)
        
        if (editionDetails) {
          // Convert edition data to work-like format
          return {
            key: editionDetails.key,
            title: editionDetails.title,
            authors: editionDetails.authors?.map((author: any) => ({
              author: { key: author.key }
            })),
            description: editionDetails.description,
            subjects: editionDetails.subjects,
            covers: editionDetails.covers,
            first_publish_date: editionDetails.publish_date,
            publishers: editionDetails.publishers,
            languages: editionDetails.languages?.map((lang: any) => ({ key: lang })),
            type: { key: '/type/edition' }
          }
        }
        
        // Fallback to work details
        const workDetails = await openLibraryService.getWorkDetails(slug)
        console.log('Work details:', workDetails)
        return workDetails
      } catch (err) {
        console.error('Error in queryFn:', err)
        throw err
      }
    },
    initialData: initialData, // Use SSR data as initial data
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  if (isLoading) {
    return <BookDetailsSkeleton />
  }

  if (error) {
    console.error('Error loading book:', error)
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <h2 className="text-2xl font-bold text-foreground">{t('notFound')}</h2>
        <p className="text-default-500">Error: {error.message}</p>
        <Button 
          color="primary" 
          startContent={<ArrowLeft className="w-4 h-4" />}
          onPress={() => router.push('/')}
        >
          {t('backToHome')}
        </Button>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <h2 className="text-2xl font-bold text-foreground">{t('notFound')}</h2>
        <p className="text-default-500">No book data found for slug: {slug}</p>
        <div className="bg-gray-100 p-4 rounded-lg max-w-md">
          <h3 className="font-bold mb-2">Debug Info:</h3>
          <p><strong>Slug:</strong> {slug}</p>
          <p><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</p>
          <p><strong>Error:</strong> {error ? error.message : 'None'}</p>
        </div>
        <Button 
          color="primary" 
          startContent={<ArrowLeft className="w-4 h-4" />}
          onPress={() => router.push('/')}
        >
          {t('backToHome')}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <div className="flex justify-between items-center mb-4">
        <Button 
          variant="bordered" 
          startContent={<ArrowLeft className="w-4 h-4" />}
          onPress={() => router.push('/')}
        >
          {t('backToHome')}
        </Button>
        
        {/* Watch Button */}
        <BookWatchButton
          bookId={slug}
          bookTitle={book.title}
          bookAuthor={book.authors?.[0]?.author.key.split('/').pop()?.replace(/_/g, ' ')}
          bookCover={book.covers?.[0] ? openLibraryService.getCoverUrl(book.covers[0], 'M') : undefined}
        />
      </div>

      {/* Book Details */}
      <Card className="w-full">
        <CardBody className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Cover */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <Image
                  src={book.covers?.[0] ? openLibraryService.getCoverUrl(book.covers[0], 'L') : '/placeholder-book.svg'}
                  alt={book.title}
                  className="w-full max-w-sm h-auto object-cover rounded-lg shadow-lg"
                  fallbackSrc="/placeholder-book.svg"
                />
              </div>
            </div>

            {/* Book Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">
                  {book.title}
                </h1>
                
                {/* Authors */}
                {book.authors && book.authors.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {t('author')}:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {book.authors.map((author, index) => (
                        <Chip 
                          key={index} 
                          variant="flat" 
                          color="primary"
                          className="text-sm"
                        >
                          {author.author.key.split('/').pop()?.replace(/_/g, ' ')}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Divider />

              {/* Publication Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {book.first_publish_date && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {t('published')}:
                    </h4>
                    <p className="text-default-600">{book.first_publish_date}</p>
                  </div>
                )}

                {book.publishers && book.publishers.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {t('publisher')}:
                    </h4>
                    <p className="text-default-600">{book.publishers.join(', ')}</p>
                  </div>
                )}

                {book.languages && book.languages.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {t('language')}:
                    </h4>
                    <p className="text-default-600">
                      {book.languages.map(lang => lang.key.split('/').pop()).join(', ')}
                    </p>
                  </div>
                )}
              </div>

              {/* Subjects */}
              {book.subjects && book.subjects.length > 0 && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">
                    {t('subjects')}:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {book.subjects.slice(0, 10).map((subject, index) => (
                      <Chip 
                        key={index} 
                        variant="dot" 
                        color="default"
                        className="text-sm"
                      >
                        {subject}
                      </Chip>
                    ))}
                    {book.subjects.length > 10 && (
                      <Chip variant="flat" color="default" className="text-sm">
                        +{book.subjects.length - 10} {t('moreSubjects')}
                      </Chip>
                    )}
                  </div>
                </div>
              )}

              {/* Description */}
              {book.description && (
                <div>
                  <h4 className="font-semibold text-foreground mb-3">
                    {t('description')}:
                  </h4>
                  <div className="prose prose-sm max-w-none text-default-600">
                    {typeof book.description === 'string' 
                      ? book.description 
                      : book.description.value
                    }
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Comments Section */}
      <div className="mt-8">
        <BookComments bookId={slug} />
      </div>
    </div>
  )
}

// Loading Skeleton
const BookDetailsSkeleton = () => {
  return (
    <div className="space-y-6">
      <Skeleton className="w-32 h-10 rounded-lg" />
      
      <Card className="w-full">
        <CardBody className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cover Skeleton */}
            <div className="flex justify-center lg:justify-start">
              <Skeleton className="w-full max-w-sm h-96 rounded-lg" />
            </div>

            {/* Info Skeleton */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-3">
                <Skeleton className="w-3/4 h-12 rounded-lg" />
                <Skeleton className="w-1/2 h-6 rounded-lg" />
              </div>
              
              <Divider />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="w-full h-16 rounded-lg" />
                <Skeleton className="w-full h-16 rounded-lg" />
                <Skeleton className="w-full h-16 rounded-lg" />
              </div>
              
              <Skeleton className="w-full h-24 rounded-lg" />
              <Skeleton className="w-full h-32 rounded-lg" />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
