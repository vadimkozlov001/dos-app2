'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { Star, Award, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const features = [
    {
      icon: Star,
      title: 'Система репутации',
      description: 'Зарабатывай баллы за работы, отзывы и активность',
    },
    {
      icon: Award,
      title: 'Достижения',
      description: 'Открывай достижения и получай особые награды',
    },
    {
      icon: TrendingUp,
      title: 'Рейтинги',
      description: 'Соревнуйся с лучшими барберами страны',
    },
    {
      icon: Users,
      title: 'Сообщество',
      description: 'Общайся с коллегами и развивайся вместе',
    },
  ];

  return (
    <div className="min-h-screen bg-ios-light-bg dark:bg-ios-dark-bg">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="h-20 w-20 mx-auto bg-gradient-to-br from-gold to-ios-blue rounded-ios-xl flex items-center justify-center shadow-ios-lg">
              <Star className="h-10 w-10 text-white" />
            </div>
          </motion.div>
          <h1 className="text-ios-large-title md:text-[48px] md:leading-[56px] font-bold mb-4">
            DOS | E
          </h1>
          <p className="text-ios-title-3 md:text-[22px] text-ios-gray mb-8 max-w-2xl mx-auto leading-relaxed">
            Профессиональная платформа для барберов с системой репутации,
            достижений и обучения
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href={ROUTES.SIGN_UP}>
              <Button size="lg" className="w-full sm:w-auto">
                Начать сейчас
              </Button>
            </Link>
            <Link href={ROUTES.SIGN_IN}>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Войти
              </Button>
            </Link>
          </motion.div>
        </motion.header>

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-ios-xl ios-blur bg-ios-light-card/80 dark:bg-ios-dark-card/80 border border-ios-light-separator dark:border-ios-dark-separator shadow-ios hover:shadow-ios-md transition-all"
            >
              <feature.icon className="h-10 w-10 text-gold mb-4" />
              <h3 className="text-ios-headline font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-ios-subheadline text-ios-gray leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </section>

        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.4 }}
          className="text-center p-8 md:p-12 rounded-ios-xl ios-blur bg-gradient-to-br from-ios-blue/10 to-gold/10 border border-gold/30 shadow-ios-lg"
        >
          <h2 className="text-ios-title-1 font-bold mb-4">
            Готов поднять свою карьеру на новый уровень?
          </h2>
          <p className="text-ios-body text-ios-gray mb-8 max-w-lg mx-auto">
            Присоединяйся к тысячам профессионалов уже сегодня
          </p>
          <Link href={ROUTES.SIGN_UP}>
            <Button size="lg">Создать аккаунт</Button>
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
