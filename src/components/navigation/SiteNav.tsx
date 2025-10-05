'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { Chrome as Home, LayoutDashboard, Image, Award, GraduationCap, Briefcase, Star, CreditCard, Bell, Settings, CircleHelp as HelpCircle, Shield, Layers, Users, Video, Trophy, FileText, Lock, LogIn, UserPlus } from 'lucide-react';

const navSections = [
  {
    title: 'Marketing',
    items: [
      { href: '/marketing/landing', label: 'Landing', icon: Home, code: 'W-01' },
      { href: '/marketing/pricing', label: 'Pricing', icon: CreditCard, code: 'W-02' },
      { href: '/marketing/about', label: 'About', icon: FileText, code: 'W-03' },
      { href: '/marketing/blog', label: 'Blog', icon: FileText, code: 'W-04' },
      { href: '/marketing/errors', label: 'Errors', icon: Shield, code: 'W-05' },
    ],
  },
  {
    title: 'Auth',
    items: [
      { href: '/auth/sign-in', label: 'Sign In', icon: LogIn, code: 'W-10' },
      { href: '/auth/sign-up', label: 'Sign Up', icon: UserPlus, code: 'W-11' },
      { href: '/auth/2fa', label: '2FA', icon: Lock, code: 'W-12' },
      { href: '/auth/reset-password', label: 'Reset Password', icon: Lock, code: 'W-13' },
      { href: '/auth/consents', label: 'Consents', icon: FileText, code: 'W-14' },
      { href: '/auth/onboarding', label: 'Onboarding', icon: Users, code: 'W-15' },
      { href: '/auth/empty', label: 'Empty State', icon: Layers, code: 'W-16' },
    ],
  },
  {
    title: 'Dashboard',
    items: [
      { href: '/dashboard/main', label: 'Main', icon: LayoutDashboard, code: 'W-20' },
      { href: '/dashboard/notifications', label: 'Notifications', icon: Bell, code: 'W-21' },
      { href: '/dashboard/search', label: 'Search', icon: Home, code: 'W-22' },
    ],
  },
  {
    title: 'Feed',
    items: [
      { href: '/feed/works', label: 'Works Feed', icon: Image, code: 'W-30' },
      { href: '/feed/teachers-videos', label: 'Teachers Videos', icon: Video, code: 'W-31' },
      { href: '/feed/challenges', label: 'Challenges', icon: Trophy, code: 'W-32' },
      { href: '/feed/ads', label: 'Ads', icon: FileText, code: 'W-33' },
    ],
  },
  {
    title: 'Profiles',
    items: [
      { href: '/profile/barber', label: 'Barber', icon: Users, code: 'W-40' },
      { href: '/profile/director', label: 'Director', icon: Users, code: 'W-41' },
      { href: '/profile/barbershop', label: 'Barbershop', icon: Home, code: 'W-42' },
      { href: '/profile/branch', label: 'Branch', icon: Home, code: 'W-43' },
    ],
  },
  {
    title: 'Achievements',
    items: [
      { href: '/achievements/grid', label: 'Grid', icon: Award, code: 'W-50' },
      { href: '/achievements/detail', label: 'Detail', icon: Award, code: 'W-51' },
      { href: '/achievements/trophy', label: 'Trophy', icon: Trophy, code: 'W-52' },
      { href: '/achievements/leaderboards', label: 'Leaderboards', icon: Star, code: 'W-53' },
    ],
  },
  {
    title: 'Courses',
    items: [
      { href: '/courses/catalog', label: 'Catalog', icon: GraduationCap, code: 'W-60' },
      { href: '/courses/detail', label: 'Detail', icon: GraduationCap, code: 'W-61' },
      { href: '/courses/my-learning', label: 'My Learning', icon: GraduationCap, code: 'W-62' },
    ],
  },
  {
    title: 'Works',
    items: [
      { href: '/works/gallery', label: 'Gallery', icon: Image, code: 'W-70' },
      { href: '/works/detail', label: 'Detail', icon: Image, code: 'W-71' },
      { href: '/works/upload', label: 'Upload', icon: Image, code: 'W-72' },
    ],
  },
  {
    title: 'Ratings',
    items: [
      { href: '/ratings/top-barbers', label: 'Top Barbers', icon: Star, code: 'W-80' },
      { href: '/ratings/top-works', label: 'Top Works', icon: Star, code: 'W-81' },
      { href: '/ratings/top-teachers', label: 'Top Teachers', icon: Star, code: 'W-82' },
    ],
  },
  {
    title: 'Vacancies',
    items: [
      { href: '/vacancies/list', label: 'List', icon: Briefcase, code: 'W-90' },
      { href: '/vacancies/ads-manager', label: 'Ads Manager', icon: Briefcase, code: 'W-91' },
    ],
  },
  {
    title: 'Payments',
    items: [
      { href: '/payments/premium', label: 'Premium', icon: CreditCard, code: 'W-100' },
      { href: '/payments/checkout', label: 'Checkout', icon: CreditCard, code: 'W-101' },
      { href: '/payments/history', label: 'History', icon: CreditCard, code: 'W-102' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { href: '/notifications/center', label: 'Center', icon: Bell, code: 'W-110' },
      { href: '/notifications/templates', label: 'Templates', icon: Bell, code: 'W-111' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { href: '/settings/account', label: 'Account', icon: Settings, code: 'W-120' },
      { href: '/settings/privacy', label: 'Privacy', icon: Settings, code: 'W-121' },
      { href: '/settings/notifications', label: 'Notifications', icon: Settings, code: 'W-122' },
      { href: '/settings/security', label: 'Security', icon: Lock, code: 'W-123' },
      { href: '/settings/connections', label: 'Connections', icon: Users, code: 'W-124' },
      { href: '/settings/data', label: 'Data', icon: FileText, code: 'W-125' },
    ],
  },
  {
    title: 'Support',
    items: [
      { href: '/support/help', label: 'Help Center', icon: HelpCircle, code: 'W-130' },
      { href: '/support/contact', label: 'Contact', icon: HelpCircle, code: 'W-131' },
      { href: '/support/policies', label: 'Policies', icon: FileText, code: 'W-132' },
    ],
  },
  {
    title: 'Admin',
    items: [
      { href: '/admin/users', label: 'Users', icon: Shield, code: 'W-140' },
      { href: '/admin/content', label: 'Content', icon: Shield, code: 'W-141' },
      { href: '/admin/shops', label: 'Shops', icon: Shield, code: 'W-142' },
      { href: '/admin/achievements', label: 'Achievements', icon: Shield, code: 'W-143' },
      { href: '/admin/ads', label: 'Ads', icon: Shield, code: 'W-144' },
    ],
  },
  {
    title: 'States',
    items: [
      { href: '/states/empty', label: 'Empty', icon: Layers, code: 'W-170' },
      { href: '/states/errors', label: 'Errors', icon: Layers, code: 'W-171' },
      { href: '/states/loading', label: 'Loading', icon: Layers, code: 'W-172' },
    ],
  },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#121212] border-r border-[#262626] overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gold mb-6">DOS | E Navigation</h2>

        <nav className="space-y-6">
          {navSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-ios-gray uppercase tracking-wider mb-2">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-ios text-ios-body transition-colors',
                        isActive
                          ? 'bg-ios-blue/10 text-ios-blue'
                          : 'text-foreground hover:bg-ios-dark-elevated'
                      )}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      <span className="flex-1 truncate">{item.label}</span>
                      <span className="text-ios-caption-2 text-ios-gray">{item.code}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
