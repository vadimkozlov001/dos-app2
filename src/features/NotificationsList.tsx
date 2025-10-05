'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { motion } from 'framer-motion';
import {
  Trophy,
  Star,
  MessageSquare,
  Target,
  Calendar,
  Bell,
} from 'lucide-react';
import type { Notification } from '@/types';

const iconMap = {
  achievement: Trophy,
  reputation: Star,
  review: MessageSquare,
  challenge: Target,
  season: Calendar,
  system: Bell,
};

export interface NotificationsListProps {
  notifications: Notification[];
  onNotificationClick?: (notification: Notification) => void;
}

export function NotificationsList({
  notifications,
  onNotificationClick,
}: NotificationsListProps) {
  return (
    <div className="space-y-3">
      {notifications.map((notification, index) => {
        const Icon = iconMap[notification.type];

        return (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card
              hover
              className="cursor-pointer p-4"
              onClick={() => onNotificationClick?.(notification)}
            >
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-gold/20 h-fit">
                  <Icon className="h-5 w-5 text-gold" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">
                    {notification.title}
                  </p>
                  <p className="text-sm text-dark-500 mt-1">
                    {notification.message}
                  </p>

                  {notification.reward && (
                    <Badge variant="glass" size="sm" className="mt-2">
                      +{notification.reward} к репутации
                    </Badge>
                  )}
                </div>

                {!notification.read && (
                  <div className="w-2 h-2 rounded-full bg-gold" />
                )}
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
