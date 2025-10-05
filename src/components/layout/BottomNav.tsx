'use client';

import { Chrome as Home, BookOpen, Award, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', icon: Home, label: 'Главная' },
  { href: '/dashboard', icon: BookOpen, label: 'Курсы' },
  { href: '/dashboard', icon: Award, label: 'Достижения' },
  { href: '/profile', icon: User, label: 'Профиль' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 ios-blur bg-ios-light-card/95 dark:bg-ios-dark-card/95 border-t border-ios-light-separator dark:border-ios-dark-separator safe-area-inset-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center gap-1 px-4 py-2 min-w-[64px]"
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="relative"
              >
                <Icon
                  className={cn(
                    'h-6 w-6 transition-colors',
                    isActive
                      ? 'text-ios-blue'
                      : 'text-ios-gray'
                  )}
                />
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-ios-blue rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.div>
              <span
                className={cn(
                  'text-ios-caption-2 font-medium transition-colors',
                  isActive ? 'text-ios-blue' : 'text-ios-gray'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
