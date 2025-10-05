'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { Avatar } from '@/components/ui/Avatar';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Chrome as Home, GraduationCap, Award, Star, Bookmark, Crown, User as UserIcon, Bell, MoveVertical as MoreVertical } from 'lucide-react';
import { ROUTES } from '@/config/routes';
import type { User } from '@/types';
import { motion } from 'framer-motion';

const menuItems = [
  { label: 'Лента', icon: Home, route: ROUTES.FEED },
  { label: 'Курсы', icon: GraduationCap, route: ROUTES.COURSES },
  { label: 'Рейтинг', icon: Award, route: ROUTES.LEADERBOARD },
  { label: 'Работы', icon: Star, route: ROUTES.BEST_WORKS },
  { label: 'Закладки', icon: Bookmark, route: ROUTES.BOOKMARKS },
  { label: 'Premium', icon: Crown, route: ROUTES.PREMIUM },
  { label: 'Профиль', icon: UserIcon, route: ROUTES.PROFILE },
  { label: 'Уведомления', icon: Bell, route: ROUTES.NOTIFICATIONS },
];

export interface SidebarProps {
  user: User;
  reputation: number;
  className?: string;
}

export function Sidebar({ user, reputation, className }: SidebarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside
      className={cn(
        'w-72 h-screen sticky top-0 flex flex-col bg-ios-light-card dark:bg-ios-dark-card border-r border-ios-light-separator dark:border-ios-dark-separator px-4 py-6',
        className
      )}
    >
      <div className="flex-1 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.route;

          return (
            <Link
              key={item.route}
              href={item.route}
              className="relative block"
            >
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-ios-lg transition-colors',
                  isActive
                    ? 'bg-ios-blue/10 text-ios-blue font-semibold'
                    : 'text-foreground hover:bg-ios-gray/10 dark:hover:bg-ios-gray/20'
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="text-ios-body">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebarIndicator"
                    className="absolute right-2 w-1.5 h-1.5 bg-ios-blue rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-ios-light-separator dark:border-ios-dark-separator space-y-4">
        <div className="flex items-center justify-between px-3">
          <span className="text-ios-footnote text-ios-gray">Тема</span>
          <ThemeToggle />
        </div>

        <div className="relative">
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-3 p-3 rounded-ios-lg bg-ios-light-grouped dark:bg-ios-dark-elevated hover:bg-ios-gray/10 dark:hover:bg-ios-gray/20 transition-colors"
          >
            <Avatar src={user.avatar} alt={user.name} size="sm" />
            <div className="flex-1 min-w-0 text-left">
              <p className="font-semibold text-foreground text-ios-subheadline truncate">
                {user.name}
              </p>
              <div className="flex items-center gap-1 text-ios-caption-1 text-ios-gray">
                <Star className="h-3 w-3 fill-gold text-gold" />
                <span>{reputation.toLocaleString()}</span>
              </div>
            </div>
            <MoreVertical className="h-4 w-4 text-ios-gray flex-shrink-0" />
          </motion.button>

          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-0 right-0 mb-2 p-2 rounded-ios-lg ios-blur bg-ios-light-card/95 dark:bg-ios-dark-card/95 border border-ios-light-separator dark:border-ios-dark-separator shadow-ios-lg"
            >
              <button className="w-full text-left px-3 py-2 text-ios-body text-foreground hover:bg-ios-gray/10 dark:hover:bg-ios-gray/20 rounded-ios transition-colors">
                Выйти
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </aside>
  );
}
