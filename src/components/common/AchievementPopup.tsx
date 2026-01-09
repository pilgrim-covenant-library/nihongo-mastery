'use client';

/**
 * AchievementPopup - Celebratory popup when achievements are unlocked
 *
 * Features:
 * - Animated entrance with confetti effect
 * - Rarity-based styling
 * - XP bonus display
 * - Auto-dismiss with manual close option
 */

import { useEffect, useState } from 'react';
import { Achievement } from '@/types/gamification';
import { getRarityBackground, getRarityColor } from '@/lib/achievements';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X, Sparkles, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AchievementPopupProps {
  achievement: Achievement;
  onClose: () => void;
  autoCloseDelay?: number; // ms, default 5000
}

export function AchievementPopup({
  achievement,
  onClose,
  autoCloseDelay = 5000,
}: AchievementPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const showTimer = setTimeout(() => setIsVisible(true), 50);

    // Auto-close
    const closeTimer = setTimeout(() => {
      handleClose();
    }, autoCloseDelay);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(closeTimer);
    };
  }, [autoCloseDelay]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const rarityLabel = {
    common: 'Common',
    uncommon: 'Uncommon',
    rare: 'Rare',
    epic: 'Epic',
    legendary: 'Legendary',
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
        isVisible && !isClosing ? 'opacity-100' : 'opacity-0',
        isClosing && 'pointer-events-none'
      )}
      onClick={handleClose}
    >
      {/* Confetti particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={cn(
              'absolute w-2 h-2 rounded-full animate-confetti',
              i % 4 === 0 && 'bg-yellow-400',
              i % 4 === 1 && 'bg-pink-400',
              i % 4 === 2 && 'bg-blue-400',
              i % 4 === 3 && 'bg-green-400'
            )}
            style={{
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 0.5}s`,
              animationDuration: `${1 + Math.random()}s`,
            }}
          />
        ))}
      </div>

      <Card
        className={cn(
          'relative max-w-sm w-full transform transition-all duration-500',
          isVisible && !isClosing
            ? 'scale-100 translate-y-0'
            : 'scale-90 translate-y-8',
          getRarityBackground(achievement.rarity),
          achievement.rarity === 'legendary' && 'ring-2 ring-amber-400 ring-offset-2'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8"
          onClick={handleClose}
        >
          <X className="h-4 w-4" />
        </Button>

        <CardContent className="pt-8 pb-6 text-center">
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" />
            <span className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wide">
              Achievement Unlocked!
            </span>
            <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" />
          </div>

          {/* Icon */}
          <div
            className={cn(
              'w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl',
              'bg-white dark:bg-gray-800 shadow-lg',
              achievement.rarity === 'legendary' && 'animate-pulse ring-4 ring-amber-300'
            )}
          >
            {achievement.icon}
          </div>

          {/* Name */}
          <h2 className="text-2xl font-bold mb-1">{achievement.name}</h2>

          {/* Description */}
          <p className="text-muted-foreground mb-4">{achievement.description}</p>

          {/* Rarity badge */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className={cn('h-4 w-4', getRarityColor(achievement.rarity))} />
            <span className={cn('text-sm font-medium', getRarityColor(achievement.rarity))}>
              {rarityLabel[achievement.rarity]}
            </span>
          </div>

          {/* XP bonus */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold">
            <span className="text-lg">+{achievement.xpBonus}</span>
            <span className="text-sm">XP</span>
          </div>

          {/* Close button */}
          <Button className="mt-6 w-full" onClick={handleClose}>
            Awesome!
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * Hook for managing achievement popup queue
 */
export function useAchievementPopup() {
  const [queue, setQueue] = useState<Achievement[]>([]);
  const [current, setCurrent] = useState<Achievement | null>(null);

  const showAchievement = (achievement: Achievement) => {
    setQueue((prev) => [...prev, achievement]);
  };

  const showAchievements = (achievements: Achievement[]) => {
    setQueue((prev) => [...prev, ...achievements]);
  };

  const handleClose = () => {
    setCurrent(null);
  };

  // Process queue
  useEffect(() => {
    if (!current && queue.length > 0) {
      const next = queue[0];
      setCurrent(next);
      setQueue((prev) => prev.slice(1));
    }
  }, [current, queue]);

  return {
    current,
    showAchievement,
    showAchievements,
    handleClose,
    hasPending: queue.length > 0,
  };
}

export default AchievementPopup;
