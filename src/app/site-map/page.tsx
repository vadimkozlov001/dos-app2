'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const allPages = [
  { section: 'Marketing', pages: [
    { code: 'W-01', name: 'Landing', href: '/marketing/landing', status: 'draft' },
    { code: 'W-02', name: 'Pricing & Premium', href: '/marketing/pricing', status: 'draft' },
    { code: 'W-03', name: 'About & Brand', href: '/marketing/about', status: 'draft' },
    { code: 'W-04', name: 'Blog & Press', href: '/marketing/blog', status: 'draft' },
    { code: 'W-05', name: 'Error pages 404/500', href: '/marketing/errors', status: 'draft' },
  ]},
  { section: 'Auth & Onboarding', pages: [
    { code: 'W-10', name: 'Sign in', href: '/auth/sign-in', status: 'draft' },
    { code: 'W-11', name: 'Sign up with role', href: '/auth/sign-up', status: 'production' },
    { code: 'W-12', name: '2FA / Code', href: '/auth/2fa', status: 'draft' },
    { code: 'W-13', name: 'Reset password', href: '/auth/reset-password', status: 'draft' },
    { code: 'W-14', name: 'Consents', href: '/auth/consents', status: 'draft' },
    { code: 'W-15', name: 'Onboarding wizard', href: '/auth/onboarding', status: 'draft' },
    { code: 'W-16', name: 'Empty state', href: '/auth/empty', status: 'draft' },
  ]},
  { section: 'Dashboard', pages: [
    { code: 'W-20', name: 'Main dashboard', href: '/dashboard/main', status: 'draft' },
    { code: 'W-21', name: 'Notifications center', href: '/dashboard/notifications', status: 'draft' },
    { code: 'W-22', name: 'Global search', href: '/dashboard/search', status: 'draft' },
  ]},
  { section: 'Feed & Content', pages: [
    { code: 'W-30', name: 'Works feed', href: '/feed/works', status: 'draft' },
    { code: 'W-31', name: 'Teachers videos', href: '/feed/teachers-videos', status: 'draft' },
    { code: 'W-32', name: 'Challenges', href: '/feed/challenges', status: 'draft' },
    { code: 'W-33', name: 'Ads & Shop promos', href: '/feed/ads', status: 'draft' },
  ]},
  { section: 'Profiles', pages: [
    { code: 'W-40', name: 'Barber profile', href: '/profile/barber', status: 'production' },
    { code: 'W-41', name: 'Director profile', href: '/profile/director', status: 'draft' },
    { code: 'W-42', name: 'Barbershop profile', href: '/profile/barbershop', status: 'draft' },
    { code: 'W-43', name: 'Branch profile', href: '/profile/branch', status: 'draft' },
  ]},
  { section: 'Achievements', pages: [
    { code: 'W-50', name: 'Achievements grid', href: '/achievements/grid', status: 'draft' },
    { code: 'W-51', name: 'Achievement detail', href: '/achievements/detail', status: 'draft' },
    { code: 'W-52', name: 'DOS-E trophy page', href: '/achievements/trophy', status: 'draft' },
    { code: 'W-53', name: 'Leaderboards', href: '/achievements/leaderboards', status: 'draft' },
  ]},
  { section: 'Courses & Events', pages: [
    { code: 'W-60', name: 'Courses catalog', href: '/courses/catalog', status: 'draft' },
    { code: 'W-61', name: 'Course detail', href: '/courses/detail', status: 'draft' },
    { code: 'W-62', name: 'My learning', href: '/courses/my-learning', status: 'draft' },
  ]},
  { section: 'Works', pages: [
    { code: 'W-70', name: 'Works gallery', href: '/works/gallery', status: 'draft' },
    { code: 'W-71', name: 'Work detail', href: '/works/detail', status: 'draft' },
    { code: 'W-72', name: 'Upload work', href: '/works/upload', status: 'draft' },
  ]},
  { section: 'Ratings', pages: [
    { code: 'W-80', name: 'Top barbers', href: '/ratings/top-barbers', status: 'draft' },
    { code: 'W-81', name: 'Top works', href: '/ratings/top-works', status: 'draft' },
    { code: 'W-82', name: 'Top teachers', href: '/ratings/top-teachers', status: 'draft' },
  ]},
  { section: 'Vacancies & Ads', pages: [
    { code: 'W-90', name: 'Vacancies', href: '/vacancies/list', status: 'draft' },
    { code: 'W-91', name: 'Ads manager', href: '/vacancies/ads-manager', status: 'draft' },
  ]},
  { section: 'Payments & Premium', pages: [
    { code: 'W-100', name: 'Premium paywall', href: '/payments/premium', status: 'draft' },
    { code: 'W-101', name: 'Checkout', href: '/payments/checkout', status: 'draft' },
    { code: 'W-102', name: 'Billing history', href: '/payments/history', status: 'draft' },
  ]},
  { section: 'Notifications', pages: [
    { code: 'W-110', name: 'Notifications center', href: '/notifications/center', status: 'draft' },
    { code: 'W-111', name: 'Email & Push templates', href: '/notifications/templates', status: 'draft' },
  ]},
  { section: 'Settings', pages: [
    { code: 'W-120', name: 'Account', href: '/settings/account', status: 'draft' },
    { code: 'W-121', name: 'Privacy', href: '/settings/privacy', status: 'draft' },
    { code: 'W-122', name: 'Notifications', href: '/settings/notifications', status: 'draft' },
    { code: 'W-123', name: 'Security', href: '/settings/security', status: 'draft' },
    { code: 'W-124', name: 'Connections', href: '/settings/connections', status: 'draft' },
    { code: 'W-125', name: 'Data export & delete', href: '/settings/data', status: 'draft' },
  ]},
  { section: 'Support & Legal', pages: [
    { code: 'W-130', name: 'Help center', href: '/support/help', status: 'draft' },
    { code: 'W-131', name: 'Report bug & Contact', href: '/support/contact', status: 'draft' },
    { code: 'W-132', name: 'Terms & Privacy', href: '/support/policies', status: 'draft' },
  ]},
  { section: 'Admin', pages: [
    { code: 'W-140', name: 'Users moderation', href: '/admin/users', status: 'draft' },
    { code: 'W-141', name: 'Content moderation', href: '/admin/content', status: 'draft' },
    { code: 'W-142', name: 'Shops & Branches', href: '/admin/shops', status: 'draft' },
    { code: 'W-143', name: 'Achievements rules', href: '/admin/achievements', status: 'draft' },
    { code: 'W-144', name: 'Ads moderation', href: '/admin/ads', status: 'draft' },
  ]},
  { section: 'States', pages: [
    { code: 'W-170', name: 'Empty states', href: '/states/empty', status: 'draft' },
    { code: 'W-171', name: 'Error states', href: '/states/errors', status: 'draft' },
    { code: 'W-172', name: 'Loading states', href: '/states/loading', status: 'draft' },
  ]},
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function SiteMapPage() {
  const totalPages = allPages.reduce((sum, section) => sum + section.pages.length, 0);
  const productionPages = allPages.reduce((sum, section) =>
    sum + section.pages.filter(p => p.status === 'production').length, 0
  );

  return (
    <div className="min-h-screen bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.header
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-brand-gold mb-4">
            Карта сайта DOS | E
          </h1>
          <p className="text-lg md:text-xl text-secondary mb-2">
            Быстрый доступ ко всем разделам платформы
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <p className="text-disabled">
              {totalPages} страниц в {allPages.length} разделах
            </p>
            <span className="text-disabled">•</span>
            <p className="text-brand-success font-semibold">
              {productionPages} в производстве
            </p>
          </div>
        </motion.header>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {allPages.map((section) => (
            <motion.div
              key={section.section}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="glass-bg backdrop-blur-md rounded-2xl p-6 glass-border hover:bg-glass-bg-hover transition-all duration-200"
            >
              <h2 className="text-xl font-bold text-brand-gold mb-4">
                {section.section}
              </h2>
              <ul className="space-y-2.5">
                {section.pages.map((page) => (
                  <li key={page.code}>
                    <Link
                      href={page.href}
                      className="flex items-center gap-3 text-secondary hover:text-primary hover:translate-x-1 transition-all duration-200 group"
                    >
                      <span className="text-xs font-mono text-disabled bg-glass-bg px-2 py-1 rounded group-hover:bg-glass-bg-hover group-hover:text-brand-gold transition-all duration-200">
                        {page.code}
                      </span>
                      <span className="flex-1">{page.name}</span>
                      {page.status === 'production' && (
                        <span className="text-xs font-semibold bg-brand-success/20 text-brand-success px-2 py-0.5 rounded">
                          PROD
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
