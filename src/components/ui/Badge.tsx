'use client';

import { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full font-medium px-3 py-1',
  {
    variants: {
      variant: {
        gold: 'bg-brand-gold/70 text-black shadow-sm',
        glass: 'bg-white/5 backdrop-blur-md text-white border border-white/10',
        success: 'bg-brand-success/70 text-white shadow-sm',
        error: 'bg-brand-error/70 text-white shadow-sm',
        default: 'bg-white/5 backdrop-blur-md text-secondary border border-white/10',
      },
      size: {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-3 py-1',
        lg: 'text-base px-4 py-1.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size, className }))} {...props} />
  );
}
