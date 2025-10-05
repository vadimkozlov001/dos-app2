'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Tabs from '@radix-ui/react-tabs';
import * as Tooltip from '@radix-ui/react-tooltip';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { WorkCard } from '@/components/ui/WorkCard';
import { AchievementsGrid } from '@/features/AchievementsGrid';
import { AchievementCard } from '@/components/ui/AchievementCard';
import { ActivityHeatmap } from '@/components/ui/ActivityHeatmap';
import { Sparkles, Pencil, CircleCheck as CheckCircle, MapPin, Download, MessageCircle, Plus, Flag, ChevronDown, ChevronUp, TrendingUp, Upload, X, Crown, Star, Award, Lock, Trophy, Zap, Target, Medal, Flame, Gift, Rocket } from 'lucide-react';

type TabType = 'statistics' | 'publications' | 'achievements';

interface ReputationBreakdown {
  category: string;
  points: number;
  maxPoints: number;
  details: string;
  color: string;
}

interface Review {
  id: string;
  author: string;
  authorRole?: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  verified?: boolean;
}

const mockUser = {
  name: 'Иван Иванов',
  shopName: 'Jack The Ripper',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200',
  verified: true,
  online: true,
  country: '🇷🇺',
  location: 'Россия, Тюмень',
  category: 'Барбер – 1 категории',
  experience: 'Обучает – 3 года',
};

const mockBarbershop = {
  name: 'Jack The Ripper',
  address: 'ул. Ленина, 42, Тюмень',
  rating: 8.7,
  barbersCount: 12,
  reviewsCount: 342,
  description: 'Премиальный барбершоп в центре города',
};

const reputationBreakdown: ReputationBreakdown[] = [
  {
    category: 'Отзывы',
    points: 285,
    maxPoints: 500,
    details: 'Клиенты: +156 | Коллеги: +89 | Директора: +40 (×2)',
    color: '#10B981'
  },
  {
    category: 'Работы',
    points: 245,
    maxPoints: 400,
    details: '42 работы | Средняя оценка: 8.5 | 2 работы месяца | 1 работа года',
    color: '#6B7280'
  },
  {
    category: 'Активность',
    points: 178,
    maxPoints: 300,
    details: '3-4 работы в месяц | 5 челленджей | 2 победы',
    color: '#8B5CF6'
  },
  {
    category: 'Обучение',
    points: 165,
    maxPoints: 250,
    details: '5 курсов | 3 сертификата | Статус учителя: 3 года',
    color: '#3B82F6'
  },
  {
    category: 'Опыт',
    points: 140,
    maxPoints: 200,
    details: 'Общий стаж: 7 лет | На последнем месте: 3 года',
    color: '#EC4899'
  },
  {
    category: 'Филиал',
    points: 85,
    maxPoints: 150,
    details: 'Подтвержден директором | 127 подписчиков',
    color: '#06B6D4'
  }
];

const totalReputation = reputationBreakdown.reduce((sum, item) => sum + item.points, 0);
const totalMaxPoints = reputationBreakdown.reduce((sum, item) => sum + item.maxPoints, 0);

const mockWorks = [
  {
    id: '1',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?w=600',
    rating: 9.2,
    reviewCount: 42,
    isWorkOfYear: true,
    createdAt: '2025-09-10'
  },
  {
    id: '2',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?w=600',
    rating: 8.8,
    reviewCount: 35,
    isWorkOfMonth: true,
    createdAt: '2025-09-12'
  },
  {
    id: '3',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?w=600',
    rating: 8.5,
    reviewCount: 28,
    createdAt: '2025-09-15'
  },
  {
    id: '4',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?w=600',
    rating: 8.2,
    reviewCount: 24,
    createdAt: '2025-09-18'
  },
  {
    id: '5',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?w=600',
    rating: 8.9,
    reviewCount: 31,
    createdAt: '2025-09-20'
  },
  {
    id: '6',
    userId: '1',
    imageUrl: 'https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg?w=600',
    rating: 7.8,
    reviewCount: 19,
    createdAt: '2025-09-22'
  },
];

const mockAchievements = [
  {
    id: '1',
    name: 'Работа года 2024',
    description: 'Лучшая работа года по версии сообщества',
    icon: <Trophy className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'work',
    isPremium: false,
  },
  {
    id: '2',
    name: 'Мастер-преподаватель',
    description: 'Обучил более 50 учеников за 3 года',
    icon: <Zap className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'education',
    isPremium: false,
  },
  {
    id: '3',
    name: 'Популярный мастер',
    description: 'Более 100 подписчиков',
    icon: <Flame className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'social',
    isPremium: false,
  },
  {
    id: '4',
    name: '1000 репутации',
    description: 'Достигнут рейтинг в 1000 баллов',
    icon: <Target className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'reputation',
    isPremium: false,
  },
  {
    id: '5',
    name: 'Сертифицированный барбер',
    description: 'Получено 3 международных сертификата',
    icon: <Award className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'certification',
    isPremium: false,
  },
  {
    id: '6',
    name: 'Победитель челленджа',
    description: 'Первое место в челлендже "Классика 2024"',
    icon: <Medal className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'challenge',
    isPremium: false,
  },
  {
    id: '7',
    name: 'Легенда',
    description: 'Достигните 5000 баллов репутации',
    icon: <Star className="w-8 h-8" />,
    status: 'in_progress' as const,
    category: 'reputation',
    isPremium: true,
    progress: 30,
    total: 100,
  },
  {
    id: '8',
    name: 'VIP статус',
    description: 'Получите VIP статус',
    icon: <Crown className="w-8 h-8" />,
    status: 'in_progress' as const,
    category: 'premium',
    isPremium: true,
    progress: 55,
    total: 100,
  },
  {
    id: '9',
    name: 'Ракета',
    description: 'Быстрый старт карьеры',
    icon: <Rocket className="w-8 h-8" />,
    status: 'unlocked' as const,
    category: 'special',
    isPremium: false,
  },
  {
    id: '10',
    name: 'Подарок',
    description: 'Специальный бонус',
    icon: <Gift className="w-8 h-8" />,
    status: 'in_progress' as const,
    category: 'special',
    isPremium: true,
    progress: 80,
    total: 100,
  },
];

const mockColleagueReviews: Review[] = [
  {
    id: '1',
    author: 'Алексей Смирнов',
    authorRole: 'Директор "Premium Cuts"',
    avatar: 'АС',
    rating: 8.5,
    comment: 'Отличный профессионал, всегда на высоте. Рекомендую!',
    date: '2 дня назад',
    verified: true
  },
  {
    id: '2',
    author: 'Иван Петров',
    authorRole: 'Директор "Style Masters"',
    avatar: 'ИП',
    rating: 9.0,
    comment: 'Мастер своего дела, очень аккуратно работает.',
    date: '5 дней назад',
    verified: true
  },
  {
    id: '3',
    author: 'Михаил Козлов',
    authorRole: 'Директор "Elite Barbers"',
    avatar: 'МК',
    rating: 7.8,
    comment: 'Хороший специалист, приятно работать в одной команде.',
    date: '1 неделя назад',
    verified: true
  },
];

const premiumAchievements = mockAchievements.filter(a => a.isPremium);
const regularAchievements = mockAchievements.filter(a => !a.isPremium);

const mockActivityData = Array.from({ length: 270 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (269 - i));
  return {
    date: date.toISOString().split('T')[0],
    count: Math.floor(Math.random() * 15),
  };
});

interface TrainingRecord {
  id: string;
  studentName: string;
  studentAvatar: string;
  barbershopName: string;
  startDate: string;
  endDate?: string;
  totalHours: number;
  status: 'active' | 'completed';
  skills: string[];
  progress: number;
}

const mockTrainingRecords: TrainingRecord[] = [
  {
    id: '1',
    studentName: 'Петр Сидоров',
    studentAvatar: 'ПС',
    barbershopName: 'Jack The Ripper',
    startDate: '2025-08-01',
    endDate: '2025-09-15',
    totalHours: 120,
    status: 'completed',
    skills: ['Классическая стрижка', 'Бритье', 'Укладка'],
    progress: 100
  },
  {
    id: '2',
    studentName: 'Дмитрий Новиков',
    studentAvatar: 'ДН',
    barbershopName: 'Jack The Ripper',
    startDate: '2025-09-20',
    totalHours: 45,
    status: 'active',
    skills: ['Машинка', 'Фейд'],
    progress: 60
  },
  {
    id: '3',
    studentName: 'Андрей Волков',
    studentAvatar: 'АВ',
    barbershopName: 'Premium Cuts',
    startDate: '2025-07-10',
    endDate: '2025-08-25',
    totalHours: 80,
    status: 'completed',
    skills: ['Модельная стрижка', 'Окрашивание'],
    progress: 100
  }
];

const totalStudentsTrained = mockTrainingRecords.filter(r => r.status === 'completed').length;
const totalTrainingHours = mockTrainingRecords.reduce((sum, r) => sum + r.totalHours, 0);
const activeStudents = mockTrainingRecords.filter(r => r.status === 'active').length;

export default function BarberProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>('statistics');
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showReputationBreakdown, setShowReputationBreakdown] = useState(false);
  const [showUploadMenu, setShowUploadMenu] = useState(false);
  const [showRatingBreakdown, setShowRatingBreakdown] = useState(false);
  const [achievementFilter, setAchievementFilter] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const progressToNextLevel = ((totalReputation % 500) / 500) * 100;
  const currentLevel = Math.floor(totalReputation / 500) + 1;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Selected file:', file.name);
      setShowUploadModal(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      console.log('Dropped file:', file.name);
      setShowUploadModal(false);
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  };

  const getFilteredAchievements = () => {
    let filtered = mockAchievements;

    if (achievementFilter === 'premium') {
      filtered = mockAchievements.filter(a => a.isPremium);
    } else if (achievementFilter !== 'all') {
      filtered = mockAchievements.filter(a => {
        if (achievementFilter === 'work') return a.category === 'work';
        if (achievementFilter === 'education') return a.category === 'education';
        if (achievementFilter === 'social') return a.category === 'social';
        if (achievementFilter === 'milestones') return a.category === 'reputation' || a.category === 'certification' || a.category === 'challenge';
        return true;
      });
    }

    // Сортируем: премиум достижения идут первыми
    return filtered.sort((a, b) => {
      if (a.isPremium && !b.isPremium) return -1;
      if (!a.isPremium && b.isPremium) return 1;
      return 0;
    });
  };

  const filteredAchievements = getFilteredAchievements();
  const totalAchievementsCount = mockAchievements.filter(a => a.status === 'unlocked').length;

  return (
    <div className="min-h-screen bg-brand-dark">
      <main className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">
        <Card>
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex flex-col items-center">
                <Tooltip.Provider>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                      <button
                        onClick={() => setShowUploadModal(true)}
                        className="relative cursor-pointer"
                        onMouseEnter={() => setAvatarHovered(true)}
                        onMouseLeave={() => setAvatarHovered(false)}
                      >
                        <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-br from-brand-gold via-brand-gold to-[#FF6B00]">
                          <div className="w-full h-full rounded-full bg-[#2A3441] flex items-center justify-center text-white font-bold text-3xl">
                            ИИ
                          </div>
                          <div className="absolute bottom-1 right-1 text-2xl">
                            {mockUser.country}
                          </div>
                          <div className={`absolute bottom-1 right-1 w-6 h-6 ${mockUser.online ? 'bg-brand-success' : 'bg-red-500'} rounded-full border-4 border-brand-dark`}></div>
                          {avatarHovered && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center"
                            >
                              <Pencil className="w-8 h-8 text-white" />
                            </motion.div>
                          )}
                        </div>
                      </button>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        className="glass-bg backdrop-blur-md rounded-xl p-3 glass-border text-primary text-sm"
                        sideOffset={5}
                      >
                        Загрузить фото
                        <Tooltip.Arrow className="fill-glass-border" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                </Tooltip.Provider>
              </div>

              <div className="flex items-center justify-end gap-3 mt-2 w-full">
                <div className="relative">
                  <button
                    onMouseEnter={() => setShowUploadMenu(true)}
                    onMouseLeave={() => setShowUploadMenu(false)}
                    className="w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    <Plus className="w-7 h-7 text-white" />
                  </button>

                  <AnimatePresence>
                    {showUploadMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        onMouseEnter={() => setShowUploadMenu(true)}
                        onMouseLeave={() => setShowUploadMenu(false)}
                        className="absolute top-full right-0 mt-2 w-56 rounded-2xl overflow-hidden z-50"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)',
                          backdropFilter: 'blur(20px) saturate(180%)',
                          border: '1px solid rgba(255, 255, 255, 0.18)',
                          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <div className="relative">
                          <div
                            className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-50 pointer-events-none"
                            style={{
                              background: 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.1) 0%, transparent 60%)'
                            }}
                          />
                          <button className="relative w-full px-4 py-3 text-left text-sm text-white/40 hover:bg-white/10 transition-all flex items-center gap-2 cursor-not-allowed">
                            <Upload className="w-4 h-4" />
                            История
                            <span className="ml-auto text-xs">(Hidden)</span>
                          </button>
                          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                          <button
                            onClick={() => setShowUploadModal(true)}
                            className="relative w-full px-4 py-3 text-left text-sm text-white hover:bg-white/10 transition-all flex items-center gap-2"
                          >
                            <Star className="w-4 h-4" />
                            Рейтинговая публикация
                          </button>
                          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                          <button className="relative w-full px-4 py-3 text-left text-sm text-white/40 hover:bg-white/10 transition-all flex items-center gap-2 cursor-not-allowed">
                            <Award className="w-4 h-4" />
                            Обучающий материал
                            <span className="ml-auto text-xs">(Hidden)</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
              <h1 className="text-2xl font-bold text-primary">{mockUser.name}</h1>
              {mockUser.verified && (
                <Tooltip.Provider>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                      <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        className="glass-bg backdrop-blur-md rounded-xl p-3 glass-border text-primary text-sm"
                        sideOffset={5}
                      >
                        Верифицированный аккаунт
                        <Tooltip.Arrow className="fill-glass-border" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                </Tooltip.Provider>
              )}
              <div className="flex items-center gap-2 ml-auto">
                <div className="flex items-center gap-2">
                  <Tooltip.Provider>
                    <Tooltip.Root>
                      <Tooltip.Trigger asChild>
                        <div>
                          <Badge
                            variant="gold"
                            className="bg-gradient-to-r from-[#FF6B00]/60 to-[#FF8C00]/60 cursor-pointer"
                          >
                            <Flag className="w-3 h-3 mr-1" />
                            42
                          </Badge>
                        </div>
                      </Tooltip.Trigger>
                      <Tooltip.Portal>
                        <Tooltip.Content
                          className="glass-bg backdrop-blur-md rounded-xl p-3 glass-border text-primary text-sm"
                          sideOffset={5}
                        >
                          <span className="text-[#FF6B00] font-semibold">Оранжевый флажок</span>
                          <br />
                          Лучшая работа года
                          <Tooltip.Arrow className="fill-glass-border" />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  </Tooltip.Provider>

                  <Tooltip.Provider>
                    <Tooltip.Root>
                      <Tooltip.Trigger asChild>
                        <div>
                          <Badge
                            variant="glass"
                            className="bg-gradient-to-r from-brand-barber-blue/60 to-[#1565C0]/60 cursor-pointer"
                          >
                            <Flag className="w-3 h-3 mr-1" />
                            18
                          </Badge>
                        </div>
                      </Tooltip.Trigger>
                      <Tooltip.Portal>
                        <Tooltip.Content
                          className="glass-bg backdrop-blur-md rounded-xl p-3 glass-border text-primary text-sm"
                          sideOffset={5}
                        >
                          <span className="text-brand-barber-blue font-semibold">Синий флажок</span>
                          <br />
                          Лучшая работа месяца
                          <Tooltip.Arrow className="fill-glass-border" />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  </Tooltip.Provider>
                </div>

                <Tooltip.Provider>
                  <Tooltip.Root open={showRatingBreakdown} onOpenChange={setShowRatingBreakdown}>
                    <Tooltip.Trigger asChild>
                      <button
                        onMouseEnter={() => setShowRatingBreakdown(true)}
                        onMouseLeave={() => setShowRatingBreakdown(false)}
                        className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full hover:bg-white/10 transition-all"
                      >
                        <Star className="w-5 h-5 text-blue-500 fill-blue-500" />
                        <span className="text-xl font-bold text-primary">7.8</span>
                      </button>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        className="glass-bg backdrop-blur-md rounded-xl p-4 glass-border text-primary text-sm max-w-xs"
                        sideOffset={5}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-secondary">Отзывы клиентов:</span>
                            <span className="text-blue-500 font-semibold">8.2</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-secondary">Отзывы директоров:</span>
                            <span className="text-blue-500 font-semibold">7.9</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-secondary">Качество работ:</span>
                            <span className="text-blue-500 font-semibold">8.5</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-secondary">Обучение:</span>
                            <span className="text-blue-500 font-semibold">7.0</span>
                          </div>
                          <div className="h-px bg-white/10 my-2"></div>
                          <div className="flex items-center justify-between font-semibold">
                            <span className="text-brand-gold">Общий рейтинг:</span>
                            <span className="text-brand-gold text-lg">7.8</span>
                          </div>
                        </div>
                        <Tooltip.Arrow className="fill-glass-border" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                </Tooltip.Provider>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6 text-secondary justify-center md:justify-start">
              <MapPin className="w-4 h-4" />
              <span>{mockUser.location}</span>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                <Download className="w-5 h-5 mr-2" />
                Скачать досье
              </Button>
              <Tooltip.Provider>
                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <div>
                      <Button variant="secondary" className="px-6" disabled>
                        <Lock className="w-4 h-4 mr-2" />
                        Написать
                      </Button>
                    </div>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content
                      className="glass-bg backdrop-blur-md rounded-xl p-3 glass-border text-primary text-sm max-w-xs"
                      sideOffset={5}
                    >
                      Отправка сообщений доступна только для премиум аккаунтов
                      <Tooltip.Arrow className="fill-glass-border" />
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
              </Tooltip.Provider>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Tooltip.Provider>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                      <button
                        onClick={() => window.location.href = '/profile/barbershop'}
                        className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-gray-500/20 to-gray-600/20 hover:from-gray-500/30 hover:to-gray-600/30 transition-all backdrop-blur-md border border-gray-500/30 text-primary flex items-center gap-2"
                      >
                        {mockUser.shopName}
                        <CheckCircle className="w-4 h-4 text-gray-400 fill-gray-400" />
                      </button>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        className="glass-bg backdrop-blur-md rounded-xl p-4 glass-border space-y-3 max-w-xs"
                        sideOffset={5}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-primary">{mockBarbershop.name}</h3>
                            <CheckCircle className="w-4 h-4 text-gray-400 fill-gray-400" />
                          </div>
                          <p className="text-secondary text-sm">{mockBarbershop.description}</p>
                          <div className="flex items-center gap-2 text-sm text-secondary">
                            <MapPin className="w-4 h-4" />
                            <span>{mockBarbershop.address}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                              <span className="font-semibold text-primary">{mockBarbershop.rating}</span>
                            </div>
                            <span className="text-secondary">{mockBarbershop.barbersCount} барберов</span>
                            <span className="text-secondary">{mockBarbershop.reviewsCount} отзывов</span>
                          </div>
                        </div>
                        <Button variant="primary" size="sm" className="w-full">
                          Перейти в профиль
                        </Button>
                        <Tooltip.Arrow className="fill-glass-border" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                </Tooltip.Provider>
                <Tooltip.Provider>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                      <div className="cursor-pointer">
                        <CheckCircle className="w-5 h-5 text-green-500 fill-green-500" />
                      </div>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        className="glass-bg backdrop-blur-md rounded-xl p-4 glass-border space-y-2"
                          sideOffset={5}
                        >
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-primary text-sm font-medium">
                            Верифицированный барбершоп
                          </span>
                        </div>
                        <Tooltip.Arrow className="fill-glass-border" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                </Tooltip.Provider>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="gold" className="bg-gradient-to-r from-[#FF6B00]/60 to-[#FF8C00]/60">
                  {mockUser.category}
                </Badge>
                <Badge variant="glass" className="bg-gradient-to-r from-brand-barber-blue/60 to-[#1565C0]/60">
                  {mockUser.experience}
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-white/5 to-white/[0.02]">
          <CardContent className="p-6">
            <button
              onClick={() => setShowReputationBreakdown(!showReputationBreakdown)}
              className="w-full text-left"
            >
              <div className="flex items-end gap-3">
                <span className="text-6xl font-bold text-brand-gold">{totalReputation}</span>
                <div className="pb-2 flex items-center gap-1 text-brand-success font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xl">+204</span>
                </div>
                <div className="pb-3 ml-auto">
                  {showReputationBreakdown ? (
                    <ChevronUp className="w-6 h-6 text-brand-gold" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-brand-gold" />
                  )}
                </div>
              </div>
            </button>

            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-secondary">Уровень {currentLevel}</span>
                <span className="text-secondary">До следующего уровня: {500 - (totalReputation % 500)}</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-gold to-[#FF6B00] transition-all duration-500"
                  style={{ width: `${progressToNextLevel}%` }}
                ></div>
              </div>
            </div>

            <div className={`overflow-hidden transition-all duration-500 ${showReputationBreakdown ? 'max-h-[2000px] mt-6' : 'max-h-0'}`}>
              <div className="space-y-4">
                {reputationBreakdown.map((item, index) => (
                  <div key={index} className="p-4 glass-bg rounded-2xl glass-border hover:border-white/10 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="font-semibold text-primary">{item.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold" style={{ color: item.color }}>
                          {item.points}
                        </span>
                        <span className="text-secondary text-sm">/ {item.maxPoints}</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${(item.points / item.maxPoints) * 100}%`,
                          backgroundColor: item.color
                        }}
                      ></div>
                    </div>
                    <p className="text-secondary text-xs">{item.details}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-br from-brand-gold/10 to-[#FF6B00]/10 rounded-2xl border border-brand-gold/20">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-brand-gold">Всего баллов</span>
                  <span className="text-3xl font-bold text-brand-gold">{totalReputation} / {totalMaxPoints}</span>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full bg-gradient-to-r from-brand-gold to-[#FF6B00]"
                    style={{ width: `${(totalReputation / totalMaxPoints) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="sticky top-0 z-10 bg-brand-dark/95 backdrop-blur-sm">
          <div className="glass-bg backdrop-blur-md rounded-xl p-1 glass-border flex gap-1 mb-6">
            <button
              onClick={() => setActiveTab('statistics')}
              className={`flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'statistics'
                  ? 'bg-white/10 text-white'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Статистика
            </button>
            <button
              onClick={() => setActiveTab('publications')}
              className={`flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'publications'
                  ? 'bg-white/10 text-white'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Публикации
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'achievements'
                  ? 'bg-white/10 text-white'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Достижения
            </button>
          </div>
        </div>

        <Tabs.Root value={activeTab} onValueChange={(value) => setActiveTab(value as TabType)}>
          <Tabs.List className="hidden">
            <Tabs.Trigger value="statistics" />
            <Tabs.Trigger value="publications" />
            <Tabs.Trigger value="achievements" />
          </Tabs.List>

          <AnimatePresence mode="wait">
            <Tabs.Content value="statistics" forceMount hidden={activeTab !== 'statistics'}>
              {activeTab === 'statistics' && (
                <motion.div
                  key="statistics"
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-6 space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                          <Award className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-secondary text-sm">Общий стаж</p>
                        <p className="text-3xl font-bold text-primary">7 лет</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6 space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                          <Award className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-secondary text-sm">Стаж на месте</p>
                        <p className="text-3xl font-bold text-primary">3 года</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6 space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                          <Award className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-secondary text-sm">Курсы и события</p>
                        <p className="text-3xl font-bold text-primary">5</p>
                      </CardContent>
                    </Card>
                  </div>

                  <ActivityHeatmap
                    data={mockActivityData}
                    colorScale={[
                      'rgba(255,255,255,0.05)',
                      '#3A3A3A',
                      '#555555',
                      '#FFC107',
                      'linear-gradient(90deg, #E53935, #1E88E5)',
                    ]}
                  />

                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-secondary">Отзывы клиентов</span>
                          <div className="flex items-center gap-2">
                            <span className="text-brand-success font-semibold">+134</span>
                            <span className="text-secondary">456</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-secondary">Отзывы директоров</span>
                          <div className="flex items-center gap-2">
                            <span className="text-brand-success font-semibold">+134</span>
                            <span className="text-secondary">456</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                        <Star className="w-8 h-8 text-brand-gold fill-brand-gold" />
                        <span className="text-5xl font-bold text-primary">7.8</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Отзывы от коллег</CardTitle>
                        <Badge variant="glass" className="bg-brand-barber-blue">
                          456
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {mockColleagueReviews.map((review) => (
                        <div key={review.id} className="p-4 glass-bg rounded-2xl glass-border">
                          <div className="flex items-start gap-4">
                            <button
                              onClick={() => window.location.href = '/profile/director'}
                              className="w-12 h-12 rounded-full bg-[#2A3441] flex items-center justify-center text-white font-bold flex-shrink-0 hover:bg-[#374151] transition-colors cursor-pointer"
                            >
                              {review.avatar}
                            </button>
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => window.location.href = '/profile/director'}
                                    className="font-semibold text-primary hover:text-blue-500 transition-colors cursor-pointer"
                                  >
                                    {review.author}
                                  </button>
                                  {review.verified && (
                                    <CheckCircle className="w-4 h-4 text-gray-400 fill-gray-400" />
                                  )}
                                </div>
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                                  <span className="font-semibold text-primary">{review.rating}</span>
                                </div>
                              </div>
                              {review.authorRole && (
                                <button
                                  onClick={() => window.location.href = '/profile/barbershop'}
                                  className="text-secondary text-xs hover:text-blue-500 transition-colors cursor-pointer text-left"
                                >
                                  {review.authorRole}
                                </button>
                              )}
                              <p className="text-secondary text-sm">{review.comment}</p>
                              <p className="text-secondary text-xs">{review.date}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Button variant="secondary" className="w-full">
                        Показать все отзывы (456)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-brand-gold" />
                        Обучение и наставничество
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 glass-bg rounded-2xl glass-border">
                          <div className="text-3xl font-bold text-primary mb-1">{totalStudentsTrained}</div>
                          <p className="text-secondary text-sm">Обучено барберов</p>
                        </div>
                        <div className="p-4 glass-bg rounded-2xl glass-border">
                          <div className="text-3xl font-bold text-primary mb-1">{totalTrainingHours}</div>
                          <p className="text-secondary text-sm">Часов обучения</p>
                        </div>
                        <div className="p-4 glass-bg rounded-2xl glass-border">
                          <div className="text-3xl font-bold text-brand-gold mb-1">{activeStudents}</div>
                          <p className="text-secondary text-sm">Активных учеников</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold text-primary">История обучения</h3>
                        {mockTrainingRecords.map((record) => (
                          <div key={record.id} className="p-4 glass-bg rounded-2xl glass-border space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#2A3441] flex items-center justify-center text-white font-bold flex-shrink-0">
                                  {record.studentAvatar}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-primary">{record.studentName}</h4>
                                  <p className="text-secondary text-xs">{record.barbershopName}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <Badge
                                      variant={record.status === 'completed' ? 'glass' : 'gold'}
                                      className={record.status === 'completed' ? 'bg-brand-success/20' : 'bg-brand-gold/20'}
                                    >
                                      {record.status === 'completed' ? 'Завершено' : 'В процессе'}
                                    </Badge>
                                    <span className="text-secondary text-xs">{record.totalHours} часов</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-secondary">Прогресс обучения</span>
                                <span className="text-primary font-semibold">{record.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-brand-gold to-[#FF6B00] transition-all duration-500"
                                  style={{ width: `${record.progress}%` }}
                                ></div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {record.skills.map((skill, idx) => (
                                <Badge key={idx} variant="glass" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between text-xs text-secondary pt-2 border-t border-white/5">
                              <span>Начало: {new Date(record.startDate).toLocaleDateString('ru-RU')}</span>
                              {record.endDate && (
                                <span>Окончание: {new Date(record.endDate).toLocaleDateString('ru-RU')}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-r from-brand-success/10 to-emerald-500/10 border-brand-success/20">
                    <CardContent className="p-4">
                      <p className="text-center text-brand-success font-semibold">
                        🔥 Так держать! Развивай свои навыки
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </Tabs.Content>

            <Tabs.Content value="publications" forceMount hidden={activeTab !== 'publications'}>
              {activeTab === 'publications' && (
                <motion.div
                  key="publications"
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-3 gap-1">
                    {mockWorks.map((work) => (
                      <div key={work.id} className="relative aspect-square bg-dark-100 cursor-pointer group overflow-hidden">
                        <img
                          src={work.imageUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                          <div className="flex items-center gap-1 text-white">
                            <Star className="w-5 h-5 fill-white" />
                            <span className="font-semibold">{work.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white">
                            <MessageCircle className="w-5 h-5" />
                            <span className="font-semibold">{work.reviewCount}</span>
                          </div>
                        </div>
                        {work.isWorkOfYear && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                            Работа года
                          </div>
                        )}
                        {work.isWorkOfMonth && (
                          <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                            Работа месяца
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </Tabs.Content>

            <Tabs.Content value="achievements" forceMount hidden={activeTab !== 'achievements'}>
              {activeTab === 'achievements' && (
                <motion.div
                  key="achievements"
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/30" style={{
                    background: 'linear-gradient(135deg, rgba(202, 138, 4, 0.1) 0%, rgba(161, 98, 7, 0.15) 100%)'
                  }}>
                    <CardContent className="flex items-center justify-between py-6 px-6">
                      <div className="text-left">
                        <h3 className="text-2xl font-bold text-primary mb-1">
                          Всего достижений
                        </h3>
                        <p className="text-4xl font-bold text-yellow-500">
                          {totalAchievementsCount}
                        </p>
                      </div>
                      <div className="text-yellow-500">
                        <Trophy className="w-16 h-16" />
                      </div>
                    </CardContent>
                  </Card>

                  <div className="bg-dark-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-6 overflow-x-auto">
                      <button
                        onClick={() => setAchievementFilter('all')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'all'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Все
                      </button>
                      <button
                        onClick={() => setAchievementFilter('premium')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'premium'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Premium
                      </button>
                      <button
                        onClick={() => setAchievementFilter('work')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'work'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Работы
                      </button>
                      <button
                        onClick={() => setAchievementFilter('education')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'education'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Обучение
                      </button>
                      <button
                        onClick={() => setAchievementFilter('social')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'social'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Сообщество
                      </button>
                      <button
                        onClick={() => setAchievementFilter('milestones')}
                        className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          achievementFilter === 'milestones'
                            ? 'bg-yellow-500 text-black'
                            : 'bg-transparent text-gray-400 hover:bg-gray-800/50'
                        }`}
                      >
                        Вехи
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredAchievements.map((achievement) => (
                        <AchievementCard key={achievement.id} achievement={achievement} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </Tabs.Content>
          </AnimatePresence>
        </Tabs.Root>
      </main>

      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
            style={{ backdropFilter: 'blur(12px)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative max-w-md w-full p-6 rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(40px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-primary">Загрузить фото</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-primary" />
              </button>
            </div>

            <div
              className={`border-2 border-dashed rounded-2xl p-8 transition-all ${
                isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-white/20 hover:border-white/40'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-500/10 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-primary font-semibold mb-2">Перетащите фото сюда</p>
                <p className="text-secondary text-sm mb-4">или</p>
                <Button
                  variant="primary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Выбрать файл
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <p className="text-secondary text-xs mt-4">Поддерживаются форматы: JPG, PNG, GIF (макс. 5MB)</p>
              </div>
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-50 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.1) 0%, transparent 60%)'
              }}
            />
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
