import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface ReviewsCompactRowProps {
  rating: number;
  reviewCount: number;
  experience: number;
  className?: string;
}

export function ReviewsCompactRow({
  rating,
  reviewCount,
  experience,
  className,
}: ReviewsCompactRowProps) {
  return (
    <div className={cn('flex items-center gap-3 text-sm text-dark-500', className)}>
      <div className="flex items-center gap-1">
        <span className="text-white font-medium">Рейтинг</span>
        <Star className="h-4 w-4 fill-gold text-gold" />
        <span className="text-white font-semibold">{rating.toFixed(1)}</span>
      </div>
      <span>|</span>
      <div>
        <span className="text-white font-medium">{reviewCount}</span> отзывов
      </div>
      <span>|</span>
      <div>
        Стаж: <span className="text-white font-medium">{experience}</span>{' '}
        {experience === 1 ? 'год' : experience < 5 ? 'года' : 'лет'}
      </div>
    </div>
  );
}
