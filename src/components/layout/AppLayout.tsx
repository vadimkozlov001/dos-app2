'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { RightSidebar } from './RightSidebar';
import { BottomNav } from './BottomNav';
import type { User, Notification } from '@/types';

export interface AppLayoutProps {
  children: ReactNode;
  user: User;
  reputation: number;
  notifications: Notification[];
  showRightSidebar?: boolean;
}

export function AppLayout({
  children,
  user,
  reputation,
  notifications,
  showRightSidebar = true,
}: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-ios-light-bg dark:bg-ios-dark-bg">
      <Sidebar user={user} reputation={reputation} className="hidden md:flex" />

      <main className="flex-1 overflow-x-hidden pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto px-4 py-6 md:p-6">{children}</div>
      </main>

      {showRightSidebar && (
        <RightSidebar notifications={notifications} className="hidden lg:block" />
      )}

      <BottomNav />
    </div>
  );
}
