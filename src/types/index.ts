export type UserRole = 'barber' | 'director' | 'branch' | 'admin';

export type AchievementStatus = 'locked' | 'unlocked' | 'in_progress';

export type NotificationType =
  | 'achievement'
  | 'reputation'
  | 'review'
  | 'challenge'
  | 'season'
  | 'system';

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: UserRole;
  reputation: number;
  level: string;
  online?: boolean;
}

export interface Work {
  id: string;
  userId: string;
  imageUrl: string;
  rating?: number;
  reviewCount?: number;
  isWorkOfMonth?: boolean;
  isWorkOfYear?: boolean;
  createdAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string | React.ReactNode;
  status: AchievementStatus;
  progress?: number;
  total?: number;
  category: string;
  isPremium?: boolean;
}

export interface Reputation {
  totalScore: number;
  growthThisWeek: number;
  progressToNextLevel: number;
  breakdown: {
    works: number;
    reviews: number;
    social: number;
    education: number;
  };
}

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  reward?: number;
  createdAt: string;
  read: boolean;
}

export interface Season {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  userRank?: number;
  userScore?: number;
  totalParticipants: number;
  rewards: { place: number; reward: string }[];
  isActive: boolean;
}
