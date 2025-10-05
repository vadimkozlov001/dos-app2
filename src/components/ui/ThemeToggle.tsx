'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-9 w-16 rounded-full bg-ios-light-grouped dark:bg-ios-dark-elevated" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className={cn(
        'relative h-9 w-16 rounded-full transition-colors',
        'bg-ios-light-grouped dark:bg-ios-dark-elevated',
        'hover:bg-ios-gray/20 dark:hover:bg-ios-gray/30'
      )}
      aria-label="Toggle theme"
    >
      <div
        className={cn(
          'absolute top-1 h-7 w-7 rounded-full bg-white dark:bg-ios-blue shadow-ios transition-all duration-200',
          theme === 'dark' ? 'left-8' : 'left-1'
        )}
      >
        <div className="flex items-center justify-center h-full">
          {theme === 'dark' ? (
            <Moon className="h-4 w-4 text-white" />
          ) : (
            <Sun className="h-4 w-4 text-gold" />
          )}
        </div>
      </div>
    </button>
  );
}
