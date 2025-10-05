'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { ReputationBlock } from '@/features/ReputationBlock';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CircleCheck as CheckCircle2, Target } from 'lucide-react';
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
];

const dailyTasks = [
  { id: '1', title: 'Добавить новую работу', reward: 50, completed: false },
  { id: '2', title: 'Оставить отзыв коллеге', reward: 30, completed: true },
  { id: '3', title: 'Пройти урок', reward: 40, completed: false },
];

export default function DashboardPage() {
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
        <div>
          <h1 className="text-ios-large-title font-bold mb-1">
            Привет, {mockUser.name}!
          </h1>
          <p className="text-ios-body text-ios-gray">
            У тебя отличная неделя! Продолжай в том же духе.
          </p>
        </div>

        <ReputationBlock reputation={mockReputation} />

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Ежедневные задания</CardTitle>
              <Badge variant="gold" size="sm">
                1/3 выполнено
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {dailyTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-ios-lg bg-ios-light-grouped dark:bg-ios-dark-elevated"
                >
                  <div className="flex items-center gap-3">
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-ios-green" />
                    ) : (
                      <Target className="h-5 w-5 text-gold" />
                    )}
                    <span
                      className={
                        task.completed
                          ? 'text-ios-gray line-through text-ios-body'
                          : 'text-foreground text-ios-body'
                      }
                    >
                      {task.title}
                    </span>
                  </div>
                  <Badge variant="glass" size="sm">
                    +{task.reward}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ios-blue/10 to-gold/10 border-gold/30">
          <CardContent className="text-center py-8">
            <h3 className="text-ios-title-2 font-bold mb-2">
              Участвуй в еженедельном челлендже!
            </h3>
            <p className="text-ios-body text-ios-gray mb-4">
              Выполни 5 работ до конца недели и получи бонус +500
            </p>
            <Button>Подробнее</Button>
          </CardContent>
        </Card>
      </motion.div>
    </AppLayout>
  );
}
