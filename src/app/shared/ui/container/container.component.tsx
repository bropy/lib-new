'use client';

import { FC } from 'react';
import { HeroUIProvider } from '@heroui/react';

/**
 * Props interface for ContainerComponent
 */
interface IContainerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * Container component providing responsive layout and HeroUI provider
 */
const ContainerComponent: FC<IContainerProps> = ({ children, className }) => {
  return (
    <HeroUIProvider>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
        {children}
      </div>
    </HeroUIProvider>
  );
};

export default ContainerComponent;
