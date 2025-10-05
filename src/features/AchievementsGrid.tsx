'use client';

import { AchievementCard } from '@/components/ui/AchievementCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Crown } from 'lucide-react';
import type { Achievement } from '@/types';

export interface AchievementsGridProps {
  achievements: Achievement[];
  showPremiumSection?: boolean;
  onAchievementClick?: (achievement: Achievement) => void;
}

export function AchievementsGrid({
  achievements,
  showPremiumSection = true,
  onAchievementClick,
}: AchievementsGridProps) {
  const regularAchievements = achievements.filter((a) => !a.isPremium);
  const premiumAchievements = achievements.filter((a) => a.isPremium);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {regularAchievements.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            onClick={() => onAchievementClick?.(achievement)}
          />
        ))}
      </div>

      {showPremiumSection && premiumAchievements.length > 0 && (
        <Card className="bg-gradient-to-br from-gold/10 to-dark-50 border-gold/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="h-6 w-6 text-gold" />
                <CardTitle>Premium Достижения</CardTitle>
              </div>
              <Button variant="primary" size="sm">
                Получить Premium
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {premiumAchievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  onClick={() => onAchievementClick?.(achievement)}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-gradient-to-r from-barber-red/20 to-barber-blue/20 border-gold/50">
        <CardContent className="text-center py-8">
          <h3 className="text-xl font-bold text-white mb-2">
            Собери все достижения!
          </h3>
          <p className="text-dark-500">
            Выполняй задания, участвуй в челленджах и повышай свою репутацию
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
