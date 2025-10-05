'use client';

import { NotificationsList } from '@/features/NotificationsList';
import { cn } from '@/lib/cn';
import type { Notification } from '@/types';

export interface RightSidebarProps {
  notifications: Notification[];
  className?: string;
}

export function RightSidebar({ notifications, className }: RightSidebarProps) {
  return (
    <aside
      className={cn(
        'w-80 h-screen sticky top-0 py-6 px-4 overflow-y-auto bg-ios-light-bg dark:bg-ios-dark-bg border-l border-ios-light-separator dark:border-ios-dark-separator',
        className
      )}
    >
      <h2 className="text-ios-title-2 font-bold mb-4">Уведомления</h2>
      <NotificationsList notifications={notifications} />
    </aside>
  );
}
