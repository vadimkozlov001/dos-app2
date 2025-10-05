export const APP_NAME = 'DOS | E';

export const REPUTATION_LEVELS = [
  { min: 0, max: 499, name: 'Новичок', color: '#8E8E8E' },
  { min: 500, max: 999, name: 'Ученик', color: '#5A5A5A' },
  { min: 1000, max: 2499, name: 'Мастер', color: '#1E88E5' },
  { min: 2500, max: 4999, name: 'Эксперт', color: '#FFC107' },
  { min: 5000, max: 9999, name: 'Легенда', color: '#E53935' },
  { min: 10000, max: Infinity, name: 'Титан', color: '#FFC107' },
] as const;

export const RATING_MAX = 10;

export const ACHIEVEMENT_CATEGORIES = [
  'reputation',
  'social',
  'education',
  'challenge',
  'season',
  'premium',
] as const;

export const USER_ROLES = ['barber', 'director', 'branch', 'admin'] as const;

export const NOTIFICATION_TYPES = [
  'achievement',
  'reputation',
  'review',
  'challenge',
  'season',
  'system',
] as const;
