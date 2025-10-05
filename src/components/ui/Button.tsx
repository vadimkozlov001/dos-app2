'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
import { Loader as Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 disabled:pointer-events-none disabled:opacity-50 active:scale-98',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-gold/80 text-black rounded-xl shadow-md hover:bg-brand-gold/90 hover:shadow-lg active:scale-98',
        secondary:
          'bg-white/5 border border-white/10 text-white rounded-xl backdrop-blur-md hover:bg-white/10 hover:shadow-md active:scale-98',
        outline:
          'bg-transparent border border-brand-gold/60 text-brand-gold rounded-xl hover:bg-brand-gold/5 hover:shadow-md active:scale-98',
        ghost:
          'bg-transparent text-white/80 hover:bg-white/5 rounded-xl active:scale-98',
        destructive:
          'bg-brand-error/80 text-white rounded-xl shadow-md hover:bg-brand-error/90 hover:shadow-lg active:scale-98',
        icon:
          'rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:shadow-md active:scale-98',
      },
      size: {
        default: 'h-12 px-6 text-base',
        sm: 'h-10 px-5 text-sm',
        lg: 'h-14 px-8 text-lg',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
