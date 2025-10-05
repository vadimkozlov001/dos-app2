'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { WorkCard } from '@/components/ui/WorkCard';
import { AchievementCard } from '@/components/ui/AchievementCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { RatingStars } from '@/components/ui/RatingStars';
import { ReviewsCompactRow } from '@/components/ui/ReviewsCompactRow';
import { AppLayout } from '@/components/layout/AppLayout';

const mockUser = {
  id: '1',
  name: 'Preview User',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200',
  role: 'barber' as const,
  reputation: 1000,
  level: 'Мастер',
  online: true,
};

const mockNotifications = [
  {
    id: '1',
    type: 'system' as const,
    title: 'Component Preview',
    message: 'Browse all UI components',
    createdAt: '2025-10-03',
    read: false,
  },
];

export default function ComponentsPreviewPage() {
  return (
    <AppLayout
      user={mockUser}
      reputation={mockUser.reputation}
      notifications={mockNotifications}
      showRightSidebar={false}
    >
      <div className="space-y-8">
        <div>
          <h1 className="text-h2 font-bold text-white mb-2">UI Components Preview</h1>
          <p className="text-dark-500">
            Showcase of all UI components with different variants and states
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button size="icon">⚙️</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inputs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Default input" />
            <Input placeholder="Search..." variant="search" />
            <Input placeholder="Error state" error="This field is required" />
            <Input placeholder="Disabled" disabled />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="glass">Glass</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="gold">Gold</Badge>
            <Badge size="sm">Small</Badge>
            <Badge size="lg">Large</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avatars</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-6">
            <Avatar
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200"
              alt="User"
              size="sm"
            />
            <Avatar
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200"
              alt="User"
              size="md"
              online={true}
            />
            <Avatar
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200"
              alt="User"
              size="lg"
              badge={5}
            />
            <Avatar
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200"
              alt="User"
              size="xl"
              online={false}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progress Bars</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProgressBar value={45} variant="default" />
            <ProgressBar value={75} variant="gold" />
            <ProgressBar value={30} variant="blue" showLabel={false} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rating Stars</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-white">Read-only:</span>
              <RatingStars rating={7.5} readonly />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white">Interactive:</span>
              <RatingStars rating={5} onChange={(r) => console.log(r)} />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white">Small:</span>
              <RatingStars rating={8} readonly size="sm" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reviews Compact Row</CardTitle>
          </CardHeader>
          <CardContent>
            <ReviewsCompactRow rating={8.7} reviewCount={152} experience={5} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Work Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <WorkCard
                work={{
                  id: '1',
                  userId: '1',
                  imageUrl:
                    'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?w=400',
                  rating: 8.7,
                  reviewCount: 24,
                  createdAt: '2025-09-15',
                }}
              />
              <WorkCard
                work={{
                  id: '2',
                  userId: '1',
                  imageUrl:
                    'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?w=400',
                  rating: 9.2,
                  reviewCount: 31,
                  isWorkOfMonth: true,
                  createdAt: '2025-09-10',
                }}
              />
              <WorkCard
                work={{
                  id: '3',
                  userId: '1',
                  imageUrl:
                    'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?w=400',
                  isWorkOfYear: true,
                  createdAt: '2025-09-05',
                }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Achievement Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              <AchievementCard
                achievement={{
                  id: '1',
                  name: 'Unlocked',
                  description: 'Achievement unlocked',
                  icon: '🎨',
                  status: 'unlocked',
                  category: 'works',
                }}
              />
              <AchievementCard
                achievement={{
                  id: '2',
                  name: 'In Progress',
                  description: 'Almost there',
                  icon: '⭐',
                  status: 'in_progress',
                  progress: 7,
                  total: 10,
                  category: 'reputation',
                }}
              />
              <AchievementCard
                achievement={{
                  id: '3',
                  name: 'Locked',
                  description: 'Keep working',
                  icon: '🔒',
                  status: 'locked',
                  category: 'reputation',
                }}
              />
              <AchievementCard
                achievement={{
                  id: '4',
                  name: 'Premium',
                  description: 'Premium only',
                  icon: '💎',
                  status: 'locked',
                  category: 'premium',
                  isPremium: true,
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
