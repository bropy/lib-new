import { FC } from 'react';
import { Card, CardBody, Skeleton } from '@heroui/react';

/**
 * Loading component for book details
 */
export const BookLoadingComponent: FC = () => {
  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center mb-4'>
        <Skeleton className='w-32 h-10 rounded-lg' />
      </div>

      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='flex justify-center lg:justify-start'>
              <Skeleton className='w-full max-w-sm h-96 rounded-lg' />
            </div>

            <div className='lg:col-span-2 space-y-6'>
              <div className='space-y-3'>
                <Skeleton className='w-3/4 h-12 rounded-lg' />
                <Skeleton className='w-1/2 h-6 rounded-lg' />
              </div>

              <div className='h-px bg-divider' />

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <Skeleton className='w-full h-16 rounded-lg' />
                <Skeleton className='w-full h-16 rounded-lg' />
                <Skeleton className='w-full h-16 rounded-lg' />
              </div>

              <Skeleton className='w-full h-24 rounded-lg' />
              <Skeleton className='w-full h-32 rounded-lg' />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
