'use client';

import { FC } from 'react';
import { Star } from 'lucide-react';

/**
 * Props interface for Rating component
 */
interface IRatingProps {
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly max?: number;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly disabled?: boolean;
}

/**
 * Interactive star rating component with customizable size and maximum rating
 */
export const Rating: FC<IRatingProps> = ({
  value,
  onChange,
  max = 5,
  size = 'md',
  disabled = false,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleClick = (rating: number) => {
    if (!disabled) {
      onChange(rating);
    }
  };

  return (
    <div className='flex items-center gap-1'>
      {Array.from({ length: max }, (_, index) => {
        const rating = index + 1;
        const isFilled = rating <= value;

        return (
          <button
            key={index}
            type='button'
            onClick={() => handleClick(rating)}
            disabled={disabled}
            className={`transition-colors duration-200 ${
              disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-110'
            }`}
          >
            <Star
              className={`${sizeClasses[size]} ${
                isFilled ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
