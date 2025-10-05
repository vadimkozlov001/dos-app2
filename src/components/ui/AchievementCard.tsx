'use client';

import { cn } from '@/lib/cn';
import { Lock, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Achievement } from '@/types';

export interface AchievementCardProps {
  achievement: Achievement;
  className?: string;
  onClick?: () => void;
}

export function AchievementCard({
  achievement,
  className,
  onClick,
}: AchievementCardProps) {
  const isLocked = achievement.status === 'locked';
  const isUnlocked = achievement.status === 'unlocked';
  const progress = achievement.progress ?? 0;
  const total = achievement.total ?? 100;
  const progressPercent = (progress / total) * 100;

  if (isLocked) {
    return null;
  }

  const getIconBgColor = () => {
    if (isUnlocked) {
      const categoryColors: Record<string, string> = {
        work: 'bg-orange-500/20',
        education: 'bg-blue-500/20',
        social: 'bg-purple-500/20',
        reputation: 'bg-teal-500/20',
        certification: 'bg-teal-500/20',
        challenge: 'bg-yellow-500/20',
        premium: 'bg-purple-500/20',
      };
      return categoryColors[achievement.category] || 'bg-gray-500/20';
    }
    return 'bg-gray-700/20';
  };

  const getIconColor = () => {
    if (isUnlocked) {
      const categoryColors: Record<string, string> = {
        work: 'text-orange-500',
        education: 'text-blue-500',
        social: 'text-purple-500',
        reputation: 'text-teal-500',
        certification: 'text-teal-500',
        challenge: 'text-yellow-500',
        premium: 'text-purple-500',
      };
      return categoryColors[achievement.category] || 'text-gray-500';
    }
    return 'text-gray-600';
  };

  const getStatusIndicatorColor = () => {
    if (isUnlocked) {
      const categoryColors: Record<string, string> = {
        work: 'bg-orange-500',
        education: 'bg-blue-500',
        social: 'bg-purple-500',
        reputation: 'bg-teal-500',
        certification: 'bg-teal-500',
        challenge: 'bg-yellow-500',
        premium: 'bg-purple-500',
      };
      return categoryColors[achievement.category] || 'bg-gray-500';
    }
    return 'bg-gray-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'relative p-6 rounded-2xl cursor-pointer transition-all',
        'bg-gradient-to-br from-gray-800/40 to-gray-900/40',
        'border border-gray-700/50',
        'hover:border-gray-600/50',
        className
      )}
      onClick={onClick}
    >
      {achievement.isPremium && (
        <div className="absolute -top-2 -right-2 p-1.5 bg-purple-500 rounded-full shadow-lg">
          <Crown className="h-3 w-3 text-white" />
        </div>
      )}

      <div className="flex flex-col items-center text-center gap-3">
        <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center", getIconBgColor())}>
          <div className={getIconColor()}>
            {achievement.icon}
          </div>
        </div>

        <div className="flex-1">
          <h4 className="font-semibold text-base text-white">
            {achievement.name}
          </h4>
          <p className="text-xs mt-1 text-gray-400">
            {achievement.description}
          </p>
        </div>

        {isUnlocked && (
          <div className="text-xs text-gray-500 mt-2">
            {achievement.category === 'work' && '15 декабря 2024'}
            {achievement.category === 'education' && '3 ноября 2024'}
            {achievement.category === 'social' && '18 сентября 2024'}
            {achievement.category === 'reputation' && '5 октября 2024'}
            {achievement.category === 'certification' && '12 августа 2024'}
            {achievement.category === 'challenge' && '22 октября 2024'}
          </div>
        )}

        {achievement.status === 'in_progress' && (
          <div className="w-full mt-2">
            <div className="h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full bg-gray-500"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {progress} / {total}
            </p>
          </div>
        )}
      </div>

      {isUnlocked && (
        <div className={cn("absolute bottom-3 right-3 w-2 h-2 rounded-full", getStatusIndicatorColor())} />
      )}
    </motion.div>
  );
}
