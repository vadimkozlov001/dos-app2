'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { ArrowLeft, Upload } from 'lucide-react';

export default function BarberSignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    city: '',
    experienceYears: '',
    specialty: '',
    socialLinks: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    router.push('/auth/onboarding');
  };

  return (
    <main className="min-h-screen bg-brand-dark px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-secondary hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Назад</span>
          </button>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-3">
              Регистрация барбера
            </h1>
            <p className="text-secondary">
              Заполните информацию о себе для создания профиля
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-bg backdrop-blur-md rounded-2xl p-8 glass-border"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName" className="text-primary mb-2 block">
                  Имя *
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Введите имя"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label htmlFor="lastName" className="text-primary mb-2 block">
                  Фамилия *
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Введите фамилию"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="text-primary mb-2 block">
                Email *
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-primary mb-2 block">
                Пароль *
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Минимум 8 символов"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="city" className="text-primary mb-2 block">
                  Город *
                </Label>
                <Input
                  id="city"
                  name="city"
                  type="text"
                  placeholder="Москва"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label
                  htmlFor="experienceYears"
                  className="text-primary mb-2 block"
                >
                  Опыт (лет) *
                </Label>
                <Input
                  id="experienceYears"
                  name="experienceYears"
                  type="number"
                  placeholder="5"
                  value={formData.experienceYears}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="specialty" className="text-primary mb-2 block">
                Специализация
              </Label>
              <Input
                id="specialty"
                name="specialty"
                type="text"
                placeholder="Классические стрижки, бритье"
                value={formData.specialty}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label htmlFor="socialLinks" className="text-primary mb-2 block">
                Социальные сети
              </Label>
              <Input
                id="socialLinks"
                name="socialLinks"
                type="text"
                placeholder="instagram.com/username"
                value={formData.socialLinks}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label className="text-primary mb-2 block">Фото профиля</Label>
              <div className="glass-bg backdrop-blur-md rounded-xl p-6 glass-border border-dashed hover:bg-glass-bg-hover transition-all cursor-pointer">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div className="text-center">
                    <p className="text-primary text-sm font-medium">
                      Загрузите фото
                    </p>
                    <p className="text-secondary text-xs mt-1">
                      PNG, JPG до 5MB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => router.back()}
              >
                Отмена
              </Button>
              <Button type="submit" variant="primary" className="flex-1" loading={loading}>
                Продолжить
              </Button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-6"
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
