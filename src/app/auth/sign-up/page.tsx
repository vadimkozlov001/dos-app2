'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Scissors, Briefcase, UserSearch } from 'lucide-react';

const roles = [
  {
    id: 'barber',
    title: 'Барбер',
    description: 'Профессиональный парикмахер',
    icon: Scissors,
    href: '/auth/sign-up/barber',
  },
  {
    id: 'director',
    title: 'Директор',
    description: 'Владелец барбершопа',
    icon: Briefcase,
    href: '/auth/sign-up/director',
  },
  {
    id: 'jobseeker',
    title: 'Соискатель',
    description: 'Ищу работу или стажировку',
    icon: UserSearch,
    href: '/auth/sign-up/jobseeker',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
    },
  },
};

export default function SignUpPage() {
  const router = useRouter();

  return (
    <main className="flex items-center justify-center min-h-screen bg-brand-dark px-4 py-12">
      <div className="w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Выберите роль
          </h1>
          <p className="text-lg text-secondary">
            Для продолжения регистрации выберите вашу роль в платформе
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={role.id}
                variants={cardVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="glass-bg backdrop-blur-md rounded-xl p-8 glass-border cursor-pointer transition-all duration-200 hover:bg-glass-bg-hover"
                onClick={() => router.push(role.href)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary mb-2">
                    {role.title}
                  </h2>
                  <p className="text-secondary text-sm mb-6">
                    {role.description}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(role.href);
                    }}
                  >
                    Продолжить
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-secondary text-sm">
            Уже есть аккаунт?{' '}
            <button
              onClick={() => router.push('/auth/sign-in')}
              className="text-brand-gold hover:underline"
            >
              Войти
            </button>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
