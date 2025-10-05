'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { motion } from 'framer-motion';

export interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onChange?: (rating: number) => void;
  className?: string;
}

const sizeClasses = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export function RatingStars({
  rating,
  maxRating = 10,
  readonly = false,
  size = 'md',
  onChange,
  className,
}: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const handleClick = (value: number) => {
    if (!readonly && onChange) {
      onChange(value);
    }
  };

  const displayRating = hoverRating ?? rating;

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: maxRating }, (_, i) => i + 1).map((value) => {
        const isFilled = value <= displayRating;

        return (
          <motion.button
            key={value}
            type="button"
            disabled={readonly}
            onClick={() => handleClick(value)}
            onMouseEnter={() => !readonly && setHoverRating(value)}
            onMouseLeave={() => !readonly && setHoverRating(null)}
            whileHover={!readonly ? { scale: 1.15 } : {}}
            whileTap={!readonly ? { scale: 0.9 } : {}}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className={cn(
              'transition-colors',
              !readonly && 'cursor-pointer'
            )}
          >
            <Star
              className={cn(
                sizeClasses[size],
                'stroke-2',
                isFilled
                  ? 'fill-gold text-gold'
                  : 'fill-none text-ios-gray/40 dark:text-ios-gray/30'
              )}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
