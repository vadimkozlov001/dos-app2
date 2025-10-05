'use client';

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Badge } from './Badge';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  badge?: string | number;
}

const sizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
};

const statusSizeClasses = {
  sm: 'h-2 w-2',
  md: 'h-3 w-3',
  lg: 'h-4 w-4',
  xl: 'h-5 w-5',
};

export function Avatar({
  src,
  alt,
  size = 'md',
  online,
  badge,
  className,
  ...props
}: AvatarProps) {
  return (
    <div className={cn('relative inline-block', className)} {...props}>
      <img
        src={src}
        alt={alt}
        className={cn(
          'rounded-full object-cover border-2 border-ios-light-card dark:border-ios-dark-card',
          sizeClasses[size]
        )}
      />
      {online !== undefined && (
        <div
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-ios-light-card dark:border-ios-dark-card',
            online ? 'bg-ios-green' : 'bg-ios-gray',
            statusSizeClasses[size]
          )}
        />
      )}
      {badge !== undefined && (
        <div className="absolute -top-1 -right-1">
          <Badge variant="error" size="sm">
            {badge}
          </Badge>
        </div>
      )}
    </div>
  );
}
