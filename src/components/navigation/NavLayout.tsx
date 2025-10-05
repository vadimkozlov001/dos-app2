'use client';

import { ReactNode } from 'react';
import { SiteNav } from './SiteNav';

interface NavLayoutProps {
  children: ReactNode;
}

export function NavLayout({ children }: NavLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#000000]">
      <SiteNav />
      <main className="flex-1 ml-72">
        {children}
      </main>
    </div>
  );
}
