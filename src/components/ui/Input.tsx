'use client';

import { InputHTMLAttributes, forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const inputVariants = cva(
  'w-full rounded-xl glass-bg backdrop-blur-md text-primary placeholder:text-secondary placeholder:opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:shadow-lg glass-border',
  {
    variants: {
      variant: {
        text: '',
        password: '',
        search: 'pl-10',
      },
      state: {
        default: '',
        error: 'border-brand-error ring-1 ring-brand-error/30',
        disabled: 'opacity-50 cursor-not-allowed',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-4 text-base',
        lg: 'h-14 px-5 text-lg',
      },
    },
    defaultVariants: {
      variant: 'text',
      state: 'default',
      size: 'md',
    },
  }
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, state, size, error, disabled, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={cn(
            inputVariants({
              variant,
              state: error ? 'error' : disabled ? 'disabled' : state,
              size,
              className,
            })
          )}
          disabled={disabled}
          {...props}
        />
        {error && <p className="mt-1.5 text-sm text-brand-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
