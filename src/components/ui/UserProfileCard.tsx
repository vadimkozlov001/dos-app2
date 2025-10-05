import { cn } from '@/lib/cn';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';
import { CircleCheck as CheckCircle, MapPin, Download } from 'lucide-react';

export type UserProfileCardTier = 'basic' | 'silver' | 'gold';

export interface UserProfileCardAction {
  type: 'primary' | 'secondary';
  label: string;
  onClick?: () => void;
}

export interface UserProfileCardProps {
  name: string;
  verified?: boolean;
  location?: string;
  tier?: UserProfileCardTier;
  online?: boolean;
  shop?: {
    name: string;
    verified?: boolean;
  };
  actions?: UserProfileCardAction[];
  className?: string;
}

export function UserProfileCard({
  name,
  verified = false,
  location,
  tier = 'basic',
  online = false,
  shop,
  actions,
  className,
}: UserProfileCardProps) {
  const getTierStyles = () => {
    switch (tier) {
      case 'silver':
        return {
          background: 'bg-gradient-to-r from-[#C0C0C0]/20 to-[#E0E0E0]/10',
          border: 'border-[#C0C0C0]/30',
          ringColor: '#C0C0C0',
        };
      case 'gold':
        return {
          background: 'bg-gradient-to-r from-[#FFC107]/20 to-[#FF6B00]/10',
          border: 'border-[#FFC107]/30',
          ringColor: 'linear-gradient(135deg, #FFC107 0%, #FF6B00 100%)',
        };
      default:
        return {
          background: 'bg-[rgba(255,255,255,0.05)]',
          border: 'border-[rgba(255,255,255,0.1)]',
          ringColor: 'rgba(255,255,255,0.2)',
        };
    }
  };

  const tierStyles = getTierStyles();

  return (
    <div
      className={cn(
        'p-6 rounded-2xl backdrop-blur-md border transition-all',
        tierStyles.background,
        tierStyles.border,
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="relative">
          <div
            className="relative w-20 h-20 rounded-full p-1"
            style={{
              background:
                tier === 'gold'
                  ? tierStyles.ringColor
                  : tier === 'silver'
                  ? `linear-gradient(135deg, ${tierStyles.ringColor}, ${tierStyles.ringColor})`
                  : `rgba(255,255,255,0.2)`,
            }}
          >
            <div className="w-full h-full rounded-full bg-[#2A3441] flex items-center justify-center text-white font-bold text-xl">
              ИИ
            </div>
            {online && (
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#1A1F2E]" />
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-white truncate">{name}</h3>
            {verified && (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            )}
          </div>

          {location && (
            <div className="flex items-center gap-1 text-sm text-gray-400 mb-2">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          )}

          {shop && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-300">{shop.name}</span>
              {shop.verified && (
                <CheckCircle className="w-4 h-4 text-green-500" />
              )}
            </div>
          )}
        </div>
      </div>

      {actions && actions.length > 0 && (
        <div className="mt-4 flex gap-2">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.type === 'primary' ? 'primary' : 'secondary'}
              onClick={action.onClick}
              className="flex-1"
            >
              {action.type === 'primary' && action.label.includes('Скачать') && (
                <Download className="w-4 h-4 mr-2" />
              )}
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
