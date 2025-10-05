'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import { Star, Crown, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Work } from '@/types';

export interface WorkCardProps {
  work: Work;
  className?: string;
  onRate?: (workId: string) => void;
}

export function WorkCard({ work, className, onRate }: WorkCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('relative group', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square rounded-lg overflow-hidden bg-dark-100">
        <img
          src={work.imageUrl}
          alt="Work"
          className="w-full h-full object-cover"
        />

        {(work.isWorkOfMonth || work.isWorkOfYear) && (
          <div className="absolute top-2 right-2 flex gap-1">
            {work.isWorkOfYear && (
              <div className="p-2 rounded-full bg-gold shadow-lg">
                <Crown className="h-4 w-4 text-dark" />
              </div>
            )}
            {work.isWorkOfMonth && (
              <div className="p-2 rounded-full bg-barber-blue shadow-lg">
                <Award className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
        )}

        {isHovered && onRate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center"
          >
            <button
              onClick={() => onRate(work.id)}
              className="px-6 py-3 bg-gold text-dark rounded-lg font-semibold hover:bg-gold-600 transition-colors"
            >
              Оценить
            </button>
          </motion.div>
        )}
      </div>

      {work.rating && (
        <div className="mt-2 flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-gold text-gold" />
          <span className="text-white font-medium">{work.rating.toFixed(1)}</span>
          {work.reviewCount && (
            <span className="text-dark-600">({work.reviewCount})</span>
          )}
        </div>
      )}
    </motion.div>
  );
}
