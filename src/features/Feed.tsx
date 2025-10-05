'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RatingStars } from '@/components/ui/RatingStars';
import { Share2, Award, Crown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface FeedItem {
  id: string | number;
  image: string;
  rating: number;
  votes: number;
  flag?: 'workOfMonth' | 'workOfYear';
  date: string;
}

export interface FeedProps {
  items: FeedItem[];
  onLoadMore?: () => void;
  hasMore?: boolean;
  className?: string;
}

export function Feed({ items, onLoadMore, hasMore = false, className }: FeedProps) {
  const [loadingMore, setLoadingMore] = useState(false);

  const handleLoadMore = async () => {
    if (onLoadMore) {
      setLoadingMore(true);
      await onLoadMore();
      setLoadingMore(false);
    }
  };

  const getFlagBadge = (flag?: string) => {
    if (flag === 'workOfYear') {
      return (
        <Badge variant="gold" className="flex items-center gap-1">
          <Crown className="w-3 h-3" />
          Работа года
        </Badge>
      );
    }
    if (flag === 'workOfMonth') {
      return (
        <Badge variant="glass" className="flex items-center gap-1">
          <Award className="w-3 h-3" />
          Работа месяца
        </Badge>
      );
    }
    return null;
  };

  return (
    <div className={cn('max-w-2xl mx-auto space-y-6', className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
          className="glass-bg backdrop-blur-md rounded-2xl overflow-hidden glass-border"
        >
          <div className="relative aspect-[4/5] bg-brand-dark-50">
            <img
              src={item.image}
              alt={`Work ${item.id}`}
              className="w-full h-full object-cover"
            />
            {item.flag && (
              <div className="absolute top-4 right-4">
                {getFlagBadge(item.flag)}
              </div>
            )}
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RatingStars rating={item.rating} size="lg" />
                <span className="text-2xl font-bold text-brand-gold">
                  {item.rating.toFixed(1)}
                </span>
                <span className="text-secondary text-sm">
                  {item.votes} голосов
                </span>
              </div>
              <span className="text-secondary text-sm">
                {new Date(item.date).toLocaleDateString('ru-RU')}
              </span>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                Оценить
              </Button>
              <Button variant="icon">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      ))}

      {hasMore && (
        <div className="flex justify-center py-6">
          <Button
            variant="secondary"
            onClick={handleLoadMore}
            loading={loadingMore}
          >
            Загрузить еще
          </Button>
        </div>
      )}
    </div>
  );
}
