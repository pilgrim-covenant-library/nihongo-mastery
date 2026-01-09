'use client';

/**
 * LevelBadge - Displays user level with XP progress
 *
 * Features:
 * - Visual level indicator
 * - Progress bar to next level
 * - Level title display
 * - Streak multiplier indicator
 */

import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  getLevelTitle,
  getLevelTitleColor,
  getLevelProgress,
  getXPToNextLevel,
  formatXP,
  getStreakMultiplier,
  formatStreakMultiplier,
} from '@/lib/xp';
import { cn } from '@/lib/utils';
import { Star, Flame, TrendingUp } from 'lucide-react';

interface LevelBadgeProps {
  level: number;
  xp: number;
  streak?: number;
  showProgress?: boolean;
  showStreak?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LevelBadge({
  level,
  xp,
  streak = 0,
  showProgress = true,
  showStreak = true,
  size = 'md',
  className,
}: LevelBadgeProps) {
  const title = getLevelTitle(level);
  const titleColor = getLevelTitleColor(level);
  const progress = getLevelProgress(xp);
  const xpToNext = getXPToNextLevel(xp);
  const multiplier = getStreakMultiplier(streak);
  const multiplierText = formatStreakMultiplier(streak);

  const sizeClasses = {
    sm: 'h-6 text-xs gap-1',
    md: 'h-8 text-sm gap-1.5',
    lg: 'h-10 text-base gap-2',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="flex items-center gap-2">
        {/* Level badge */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge
              variant="outline"
              className={cn(
                'flex items-center font-semibold cursor-help transition-colors',
                sizeClasses[size],
                titleColor,
                'border-current/30 hover:bg-current/10'
              )}
            >
              <Star className={cn(iconSizes[size], 'fill-current')} />
              <span>Lv. {level}</span>
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-center">
              <p className="font-semibold">{title}</p>
              <p className="text-xs text-muted-foreground">
                {formatXP(xp)} total XP
              </p>
              {xpToNext > 0 && (
                <p className="text-xs text-muted-foreground">
                  {formatXP(xpToNext)} XP to level {level + 1}
                </p>
              )}
            </div>
          </TooltipContent>
        </Tooltip>

        {/* Streak with multiplier */}
        {showStreak && streak > 0 && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge
                variant="secondary"
                className={cn(
                  'flex items-center cursor-help',
                  sizeClasses[size],
                  streak >= 7 && 'bg-orange-100 dark:bg-orange-900/30 text-orange-600'
                )}
              >
                <Flame
                  className={cn(
                    iconSizes[size],
                    streak >= 7 && 'animate-streak-fire text-orange-500'
                  )}
                />
                <span>{streak}</span>
                {multiplier > 1 && (
                  <span className="text-green-500 flex items-center gap-0.5 ml-1">
                    <TrendingUp className={cn(iconSizes[size], 'h-3 w-3')} />
                    {multiplierText}
                  </span>
                )}
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <div className="text-center">
                <p className="font-semibold">{streak} day streak!</p>
                {multiplier > 1 && (
                  <p className="text-xs text-green-500">
                    {multiplierText} XP bonus active
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Keep studying daily to maintain your streak
                </p>
              </div>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Progress bar */}
      {showProgress && (
        <div className="flex items-center gap-2">
          <Progress
            value={progress}
            className={cn(
              'flex-1',
              size === 'sm' && 'h-1',
              size === 'md' && 'h-1.5',
              size === 'lg' && 'h-2'
            )}
          />
          <span className="text-xs text-muted-foreground w-8 text-right">
            {progress}%
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Compact level indicator for use in headers/cards
 */
export function LevelIndicator({
  level,
  className,
}: {
  level: number;
  className?: string;
}) {
  const title = getLevelTitle(level);
  const titleColor = getLevelTitleColor(level);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium cursor-help',
            'bg-muted',
            titleColor,
            className
          )}
        >
          <Star className="h-3 w-3 fill-current" />
          <span>{level}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>
          Level {level} - {title}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * XP gain indicator for showing earned XP
 */
export function XPGainIndicator({
  amount,
  className,
}: {
  amount: number;
  className?: string;
}) {
  if (amount <= 0) return null;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        'bg-green-100 dark:bg-green-900/30 text-green-600',
        'animate-bounce',
        className
      )}
    >
      <TrendingUp className="h-3 w-3" />
      <span>+{amount} XP</span>
    </div>
  );
}

export default LevelBadge;
