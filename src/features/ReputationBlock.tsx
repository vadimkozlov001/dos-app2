'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { TrendingUp, Star, Users, GraduationCap, Image } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Reputation } from '@/types';

export interface ReputationBlockProps {
  reputation: Reputation;
}

export function ReputationBlock({ reputation }: ReputationBlockProps) {
  const { totalScore, growthThisWeek, progressToNextLevel, breakdown } = reputation;

  const stats = [
    { label: 'Работы', value: breakdown.works, icon: Image, color: 'text-barber-blue' },
    { label: 'Отзывы', value: breakdown.reviews, icon: Star, color: 'text-gold' },
    { label: 'Социальное', value: breakdown.social, icon: Users, color: 'text-green-500' },
    { label: 'Обучение', value: breakdown.education, icon: GraduationCap, color: 'text-purple-500' },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Репутация</CardTitle>
          <div className="flex items-center gap-2 text-green-500">
            <TrendingUp className="h-5 w-5" />
            <span className="font-semibold">+{growthThisWeek}</span>
            <span className="text-sm text-dark-600">эта неделя</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-white">
              {totalScore.toLocaleString()}
            </span>
            <span className="text-sm text-dark-600">баллов</span>
          </div>
          <ProgressBar value={progressToNextLevel} max={100} variant="gold" />
          <p className="text-sm text-dark-600 mt-2">
            {100 - progressToNextLevel}% до следующего уровня
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-lg bg-dark-100 border border-dark-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                <span className="text-sm text-dark-500">{stat.label}</span>
              </div>
              <p className="text-xl font-bold text-white">
                {stat.value.toLocaleString()}
              </p>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
