'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { ArrowLeft, Upload } from 'lucide-react';

export default function DirectorSignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    shopName: '',
    city: '',
    employeesCount: '',
    contactInfo: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    router.push('/profile/branch');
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
              Регистрация директора
            </h1>
            <p className="text-secondary">
              Заполните информацию о себе и вашем барбершопе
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

            <div>
              <Label htmlFor="shopName" className="text-primary mb-2 block">
                Название барбершопа *
              </Label>
              <Input
                id="shopName"
                name="shopName"
                type="text"
                placeholder="Мой барбершоп"
                value={formData.shopName}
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
                  htmlFor="employeesCount"
                  className="text-primary mb-2 block"
                >
                  Количество сотрудников *
                </Label>
                <Input
                  id="employeesCount"
                  name="employeesCount"
                  type="number"
                  placeholder="10"
                  value={formData.employeesCount}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactInfo" className="text-primary mb-2 block">
                Контактная информация
              </Label>
              <Input
                id="contactInfo"
                name="contactInfo"
                type="text"
                placeholder="+7 (999) 123-45-67"
                value={formData.contactInfo}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label className="text-primary mb-2 block">
                Лицензия или документы
              </Label>
              <div className="glass-bg backdrop-blur-md rounded-xl p-6 glass-border border-dashed hover:bg-glass-bg-hover transition-all cursor-pointer">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div className="text-center">
                    <p className="text-primary text-sm font-medium">
                      Загрузите документы
                    </p>
                    <p className="text-secondary text-xs mt-1">
                      PDF, PNG, JPG до 10MB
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
                Создать барбершоп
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
