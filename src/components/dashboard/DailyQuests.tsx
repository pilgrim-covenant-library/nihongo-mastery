'use client';

/**
 * DailyQuests - Display and track daily quest progress
 *
 * Features:
 * - Visual progress bars
 * - XP reward display
 * - Completion celebration
 * - Auto-refresh at midnight
 */

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { DailyQuest } from '@/types/gamification';
import { getQuestProgress } from '@/lib/quests';
import { CheckCircle, Clock, Star, Target } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DailyQuestsProps {
  quests: DailyQuest[];
  className?: string;
}

export function DailyQuests({ quests, className }: DailyQuestsProps) {
  const stats = useMemo(() => {
    const completed = quests.filter((q) => q.completed).length;
    const total = quests.length;
    const totalXP = quests.reduce((sum, q) => sum + q.xpReward, 0);
    const earnedXP = quests.filter((q) => q.completed).reduce((sum, q) => sum + q.xpReward, 0);
    const expiresAt = quests[0]?.expiresAt;

    return { completed, total, totalXP, earnedXP, expiresAt };
  }, [quests]);

  if (quests.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5" />
            Daily Quests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            No quests available. Start studying to unlock daily challenges!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5" />
            Daily Quests
          </CardTitle>
          <Badge variant={stats.completed === stats.total ? 'default' : 'secondary'}>
            {stats.completed}/{stats.total} Complete
          </Badge>
        </div>
        <CardDescription className="flex items-center justify-between">
          <span>Complete quests to earn bonus XP</span>
          {stats.expiresAt && (
            <span className="flex items-center gap-1 text-xs">
              <Clock className="h-3 w-3" />
              Resets {formatDistanceToNow(stats.expiresAt, { addSuffix: true })}
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {quests.map((quest) => (
          <QuestItem key={quest.id} quest={quest} />
        ))}

        {/* Total XP summary */}
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-sm text-muted-foreground">Total XP available</span>
          <div className="flex items-center gap-2">
            <span className="text-sm">
              <span className="font-semibold text-green-500">{stats.earnedXP}</span>
              <span className="text-muted-foreground"> / {stats.totalXP}</span>
            </span>
            <Star className="h-4 w-4 text-amber-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuestItem({ quest }: { quest: DailyQuest }) {
  const progress = getQuestProgress(quest);

  // Format display values based on quest type
  const formatProgress = () => {
    if (quest.type === 'accuracy') {
      return `${quest.current}% / ${quest.target}%`;
    }
    if (quest.type === 'time') {
      return `${quest.current}m / ${quest.target}m`;
    }
    return `${quest.current} / ${quest.target}`;
  };

  return (
    <div
      className={cn(
        'p-3 rounded-lg border transition-colors',
        quest.completed
          ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
          : 'bg-muted/30 hover:bg-muted/50'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center text-xl',
            quest.completed
              ? 'bg-green-100 dark:bg-green-800/50'
              : 'bg-muted'
          )}
        >
          {quest.completed ? (
            <CheckCircle className="h-6 w-6 text-green-500" />
          ) : (
            quest.icon
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className={cn(
              'font-medium text-sm',
              quest.completed && 'text-green-700 dark:text-green-300'
            )}>
              {quest.title}
            </h4>
            <Badge
              variant="outline"
              className={cn(
                'text-xs',
                quest.completed && 'bg-green-100 dark:bg-green-800/50 border-green-300'
              )}
            >
              +{quest.xpReward} XP
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            {quest.description}
          </p>

          {/* Progress bar */}
          <div className="flex items-center gap-2">
            <Progress
              value={progress}
              className={cn(
                'flex-1 h-1.5',
                quest.completed && '[&>div]:bg-green-500'
              )}
            />
            <span className="text-xs text-muted-foreground w-16 text-right">
              {formatProgress()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Compact quest summary for header/sidebar
 */
export function QuestSummary({
  quests,
  className,
}: {
  quests: DailyQuest[];
  className?: string;
}) {
  const completed = quests.filter((q) => q.completed).length;
  const total = quests.length;
  const allComplete = completed === total;

  if (total === 0) return null;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Target className={cn('h-4 w-4', allComplete && 'text-green-500')} />
      <span className="text-sm">
        <span className={cn('font-medium', allComplete && 'text-green-500')}>
          {completed}
        </span>
        <span className="text-muted-foreground">/{total}</span>
      </span>
    </div>
  );
}

export default DailyQuests;
