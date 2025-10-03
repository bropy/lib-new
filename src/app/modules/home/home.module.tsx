import { ContainerComponent } from '@/app/shared/ui/container';
import { FC } from 'react';
import { HeroSection } from '@/app/features/hero-section';
import { TrendingBooksComponent } from '@/app/features/trending-books';
import { type OpenLibraryBook } from '@/pkg/libraries/rest-api/service';

/**
 * Props interface for HomeModule
 */
interface IHomeModuleProps {
  readonly initialTrendingBooks?: OpenLibraryBook[];
}

const HomeModule: FC<IHomeModuleProps> = ({ initialTrendingBooks }) => {
  return (
    <ContainerComponent>
      <HeroSection />
      <div className='mt-16'>
        <TrendingBooksComponent initialData={initialTrendingBooks} />
      </div>
    </ContainerComponent>
  );
};

export default HomeModule;
