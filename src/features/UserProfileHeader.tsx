'use client';

import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CircleCheck as CheckCircle, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export interface BadgeRight {
  type: 'bookmark-orange' | 'bookmark-blue' | 'rating';
  value: number;
}

export interface ShopInfo {
  name: string;
  verified: boolean;
}

export interface Action {
  type: 'primary' | 'secondary';
  label: string;
  onClick?: () => void;
}

export interface UserProfileHeaderProps {
  name: string;
  avatar?: string;
  verified?: boolean;
  location?: string;
  online?: boolean;
  shop?: ShopInfo;
  followers?: number;
  following?: number;
  actions?: Action[];
  badgesRight?: BadgeRight[];
}

export function UserProfileHeader({
  name,
  avatar,
  verified = false,
  location,
  online = false,
  shop,
  followers,
  following,
  actions,
  badgesRight,
}: UserProfileHeaderProps) {
  const getBadgeVariant = (type: string) => {
    if (type === 'rating') return 'gold';
    return 'glass';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card>
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex items-start gap-4 flex-1">
              <Avatar
                src={avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=200'}
                alt={name}
                size="xl"
                online={online}
              />

              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold text-primary">{name}</h1>
                    {verified && (
                      <CheckCircle className="w-5 h-5 text-brand-success" />
                    )}
                  </div>

                  {location && (
                    <div className="flex items-center gap-1 text-secondary text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{location}</span>
                    </div>
                  )}
                </div>

                {shop && (
                  <div className="flex items-center gap-2">
                    <span className="text-secondary text-sm">Работает в:</span>
                    <span className="text-primary font-medium">{shop.name}</span>
                    {shop.verified && (
                      <CheckCircle className="w-4 h-4 text-brand-success" />
                    )}
                  </div>
                )}

                {(followers !== undefined || following !== undefined) && (
                  <div className="flex items-center gap-4 text-sm">
                    {followers !== undefined && (
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-secondary" />
                        <span className="text-primary font-semibold">{followers}</span>
                        <span className="text-secondary">подписчиков</span>
                      </div>
                    )}
                    {following !== undefined && (
                      <div className="flex items-center gap-1">
                        <span className="text-primary font-semibold">{following}</span>
                        <span className="text-secondary">подписок</span>
                      </div>
                    )}
                  </div>
                )}

                {actions && actions.length > 0 && (
                  <div className="flex gap-3 pt-2">
                    {actions.map((action, index) => (
                      <Button
                        key={index}
                        variant={action.type}
                        size="sm"
                        onClick={action.onClick}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {badgesRight && badgesRight.length > 0 && (
              <div className="flex md:flex-col gap-2 justify-end">
                {badgesRight.map((badge, index) => (
                  <Badge
                    key={index}
                    variant={getBadgeVariant(badge.type)}
                    size="md"
                  >
                    {badge.value}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
