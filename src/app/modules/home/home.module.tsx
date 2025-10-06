import { ContainerComponent } from '@/app/shared/ui/container';
import { FC } from 'react';
import { HeroSection } from '@/app/features/hero-section';
import { TrendingBooksComponent } from '@/app/features/trending-books';
import { WatchedBooksComponent } from '@/app/features/watched-books';
import { type OpenLibraryBook } from '@/pkg/libraries/rest-api/service';

// interface
interface IProps {
  readonly initialTrendingBooks?: OpenLibraryBook[];
}

// component
const HomeModule: FC<IProps> = (props: IProps) => {
  const { initialTrendingBooks } = props;

  // return
  return (
    <ContainerComponent>
      <HeroSection />
      <div className='mt-16'>
        <TrendingBooksComponent initialData={initialTrendingBooks} />
      </div>
      <div className='mt-16'>
        <WatchedBooksComponent />
      </div>
    </ContainerComponent>
  );
};

export default HomeModule;
