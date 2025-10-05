'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  variant?: 'default' | 'gold' | 'blue';
}

export function ProgressBar({
  value,
  max = 100,
  className,
  showLabel = false,
  variant = 'blue',
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const barColors = {
    default: 'bg-ios-gray',
    gold: 'bg-gold',
    blue: 'bg-ios-blue',
  };

  return (
    <div className={cn('w-full', className)}>
      <div className="relative h-1 bg-ios-gray/20 dark:bg-ios-gray/30 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className={cn('h-full rounded-full', barColors[variant])}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between text-ios-footnote text-ios-gray mt-1.5">
          <span>{value.toLocaleString()}</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}
