'use client';

import { FC } from 'react';
import { HeroUIProvider } from '@heroui/react';

//interface
interface IProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

// component
const ContainerComponent: FC<IProps> = (props: IProps) => {
  const { children, className } = props;

  // return
  return (
    <HeroUIProvider>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
        {children}
      </div>
    </HeroUIProvider>
  );
};

export default ContainerComponent;
