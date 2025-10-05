'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ReputationBlock } from '@/features/ReputationBlock';
import { AchievementsGrid } from '@/features/AchievementsGrid';
import { Gallery } from '@/features/Gallery';
import { ReviewsCompactRow } from '@/components/ui/ReviewsCompactRow';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import * as Tabs from '@radix-ui/react-tabs';
import { Settings, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const mockUser = {
  id: '1',
  name: 'Алексей Иванов',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200',
  role: 'barber' as const,
  reputation: 3420,
  level: 'Эксперт',
  online: true,
};

const mockReputation = {
  totalScore: 3420,
  growthThisWeek: 187,
  progressToNextLevel: 68,
  breakdown: {
    works: 1850,
    reviews: 980,
    social: 320,
    education: 270,
  },
};

const mockWorks = [
  {
    id: '1',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?w=400',
    rating: 8.7,
    reviewCount: 24,
    isWorkOfMonth: true,
    createdAt: '2025-09-15',
  },
  {
    id: '2',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?w=400',
    rating: 9.2,
    reviewCount: 31,
    createdAt: '2025-09-10',
  },
  {
    id: '3',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?w=400',
    rating: 8.4,
    reviewCount: 18,
    createdAt: '2025-09-05',
  },
  {
    id: '4',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?w=400',
    rating: 8.9,
    reviewCount: 22,
    createdAt: '2025-09-01',
  },
  {
    id: '5',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/897262/pexels-photo-897262.jpeg?w=400',
    rating: 9.0,
    reviewCount: 27,
    createdAt: '2025-08-28',
  },
  {
    id: '6',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?w=400',
    rating: 8.6,
    reviewCount: 19,
    createdAt: '2025-08-25',
  },
];

const mockAchievements = [
  {
    id: '1',
    name: 'Первая работа',
    description: 'Опубликуй свою первую работу',
    icon: '🎨',
    status: 'unlocked' as const,
    category: 'works',
  },
  {
    id: '2',
    name: 'Популярный',
    description: 'Набери 1000 репутации',
    icon: '⭐',
    status: 'in_progress' as const,
    progress: 342,
    total: 1000,
    category: 'reputation',
  },
  {
    id: '3',
    name: 'Легенда',
    description: 'Набери 10000 репутации',
    icon: '👑',
    status: 'locked' as const,
    category: 'reputation',
  },
  {
    id: '4',
    name: 'Премиум мастер',
    description: 'Получи Premium статус',
    icon: '💎',
    status: 'locked' as const,
    category: 'premium',
    isPremium: true,
  },
];

const mockNotifications = [
  {
    id: '1',
    type: 'system' as const,
    title: 'Заполни профиль',
    message: 'Заполните профиль и получите +300 к репутации',
    reward: 300,
    createdAt: '2025-10-01',
    read: false,
  },
  {
    id: '2',
    type: 'achievement' as const,
    title: 'Добавь первую работу',
    message: 'Добавьте первую работу в галерею +150',
    reward: 150,
    createdAt: '2025-10-01',
    read: false,
  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('stats');

  return (
    <AppLayout
      user={mockUser}
      reputation={mockUser.reputation}
      notifications={mockNotifications}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        <Card className="p-5">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex gap-4 items-start">
              <Avatar
                src={mockUser.avatar}
                alt={mockUser.name}
                size="xl"
                online={mockUser.online}
              />
              <div>
                <h1 className="text-ios-large-title font-bold mb-2">
                  {mockUser.name}
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="glass" size="sm">
                    {mockUser.level}
                  </Badge>
                  <span className="text-ios-subheadline text-ios-gray">Барбер</span>
                </div>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              <Settings className="h-4 w-4" />
              Настройки
            </Button>
          </div>

          <div className="mt-5 pt-5 border-t border-ios-light-separator dark:border-ios-dark-separator">
            <div className="flex items-center gap-6 text-ios-callout">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-gold fill-gold" />
                <span className="font-semibold">{mockReputation.totalScore.toLocaleString()}</span>
                <span className="text-ios-gray">репутация</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold">8.7</span>
                <span className="text-ios-gray">рейтинг</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold">152</span>
                <span className="text-ios-gray">отзывов</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold">5 лет</span>
                <span className="text-ios-gray">опыт</span>
              </div>
            </div>
          </div>
        </Card>

        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <div className="bg-ios-light-card dark:bg-ios-dark-card rounded-ios-lg overflow-hidden shadow-ios">
            <Tabs.List className="flex border-b border-ios-light-separator dark:border-ios-dark-separator overflow-x-auto">
              {[
                { value: 'stats', label: 'Статистика' },
                { value: 'works', label: 'Публикации' },
                { value: 'achievements', label: 'Достижения' },
              ].map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="relative flex-1 min-w-[120px] px-4 py-3 text-ios-body font-medium transition-colors data-[state=active]:text-ios-blue text-ios-gray hover:text-foreground"
                >
                  {tab.label}
                  {activeTab === tab.value && (
                    <motion.div
                      layoutId="profileTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-ios-blue"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          <Tabs.Content value="stats" className="space-y-4 mt-4">
            <ReputationBlock reputation={mockReputation} />
            <Card>
              <ReviewsCompactRow
                rating={8.7}
                reviewCount={152}
                experience={5}
              />
              <p className="text-ios-subheadline text-ios-gray mt-4 leading-relaxed">
                Продолжай в том же духе! Твоя репутация растет каждый день.
                Помни: качество работы и отношение к клиентам - ключ к успеху.
              </p>
            </Card>
          </Tabs.Content>

          <Tabs.Content value="works" className="mt-4">
            <Gallery works={mockWorks} columns={3} />
          </Tabs.Content>

          <Tabs.Content value="achievements" className="mt-4">
            <AchievementsGrid achievements={mockAchievements} />
          </Tabs.Content>
        </Tabs.Root>
      </motion.div>
    </AppLayout>
  );
}
