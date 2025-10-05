'use client';

import { WorkCard } from '@/components/ui/WorkCard';
import type { Work } from '@/types';

export interface GalleryProps {
  works: Work[];
  columns?: 1 | 2 | 3;
  onRate?: (workId: string) => void;
}

export function Gallery({ works, columns = 3, onRate }: GalleryProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {works.map((work) => (
        <WorkCard key={work.id} work={work} onRate={onRate} />
      ))}
    </div>
  );
}
