/**
 * SRSStageIndicator - WaniKani-style SRS stage visualization
 *
 * Maps FSRS stability/interval to familiar stage names:
 * Apprentice 1-4 → Guru 1-2 → Master → Enlightened → Burned
 */

'use client';

import { useMemo } from 'react';
import { SRSCard, SRSStage, SRS_STAGE_THRESHOLDS } from '@/types/srs';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, Sparkles, Sun, Crown } from 'lucide-react';

// Stage colors (WaniKani-inspired)
const stageColors: Record<string, { bg: string; text: string; border: string }> = {
  'Apprentice': {
    bg: 'bg-pink-100 dark:bg-pink-950',
    text: 'text-pink-700 dark:text-pink-300',
    border: 'border-pink-300 dark:border-pink-800',
  },
  'Guru': {
    bg: 'bg-purple-100 dark:bg-purple-950',
    text: 'text-purple-700 dark:text-purple-300',
    border: 'border-purple-300 dark:border-purple-800',
  },
  'Master': {
    bg: 'bg-blue-100 dark:bg-blue-950',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-300 dark:border-blue-800',
  },
  'Enlightened': {
    bg: 'bg-cyan-100 dark:bg-cyan-950',
    text: 'text-cyan-700 dark:text-cyan-300',
    border: 'border-cyan-300 dark:border-cyan-800',
  },
  'Burned': {
    bg: 'bg-amber-100 dark:bg-amber-950',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-300 dark:border-amber-800',
  },
};

const stageIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'Apprentice': Star,
  'Guru': Sparkles,
  'Master': Crown,
  'Enlightened': Sun,
  'Burned': Flame,
};

/**
 * Get the SRS stage based on scheduled days (FSRS interval)
 */
export function getStageFromCard(card: SRSCard): SRSStage {
  const days = card.scheduledDays;

  // Check thresholds in order
  const stages: SRSStage[] = [
    'Apprentice 1', 'Apprentice 2', 'Apprentice 3', 'Apprentice 4',
    'Guru 1', 'Guru 2', 'Master', 'Enlightened', 'Burned'
  ];

  for (const stage of stages) {
    const threshold = SRS_STAGE_THRESHOLDS[stage];
    if (days >= threshold.minDays && days < threshold.maxDays) {
      return stage;
    }
  }

  // Default to Burned if very high interval
  return 'Burned';
}

/**
 * Get the base stage name (without number)
 */
function getBaseStageName(stage: SRSStage): string {
  if (stage.startsWith('Apprentice')) return 'Apprentice';
  if (stage.startsWith('Guru')) return 'Guru';
  return stage;
}

/**
 * Get progress within current stage (0-100)
 */
function getStageProgress(card: SRSCard, stage: SRSStage): number {
  const threshold = SRS_STAGE_THRESHOLDS[stage];
  const range = threshold.maxDays - threshold.minDays;
  if (range === Infinity || range === 0) return 100;

  const progress = ((card.scheduledDays - threshold.minDays) / range) * 100;
  return Math.min(100, Math.max(0, progress));
}

interface SRSStageIndicatorProps {
  card: SRSCard;
  size?: 'sm' | 'md' | 'lg';
  showProgress?: boolean;
  className?: string;
}

/**
 * Single card stage indicator badge
 */
export function SRSStageIndicator({
  card,
  size = 'md',
  showProgress = false,
  className,
}: SRSStageIndicatorProps) {
  const stage = getStageFromCard(card);
  const baseName = getBaseStageName(stage);
  const colors = stageColors[baseName];
  const Icon = stageIcons[baseName];
  const progress = showProgress ? getStageProgress(card, stage) : 0;

  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-sm px-2 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <div className={cn('inline-flex flex-col gap-1', className)}>
      <Badge
        variant="outline"
        className={cn(
          colors.bg,
          colors.text,
          colors.border,
          sizeClasses[size],
          'font-medium border'
        )}
      >
        <Icon className={cn(iconSizes[size], 'mr-1')} />
        {stage}
      </Badge>
      {showProgress && (
        <Progress value={progress} className="h-1" />
      )}
    </div>
  );
}

interface SRSStageSummaryProps {
  cards: SRSCard[];
  className?: string;
}

interface StageCounts {
  apprentice: number;
  guru: number;
  master: number;
  enlightened: number;
  burned: number;
}

/**
 * Summary of cards by stage
 */
export function SRSStageSummary({ cards, className }: SRSStageSummaryProps) {
  const stageCounts = useMemo<StageCounts>(() => {
    const counts: StageCounts = {
      apprentice: 0,
      guru: 0,
      master: 0,
      enlightened: 0,
      burned: 0,
    };

    cards.forEach((card) => {
      const stage = getStageFromCard(card);
      if (stage.startsWith('Apprentice')) counts.apprentice++;
      else if (stage.startsWith('Guru')) counts.guru++;
      else if (stage === 'Master') counts.master++;
      else if (stage === 'Enlightened') counts.enlightened++;
      else if (stage === 'Burned') counts.burned++;
    });

    return counts;
  }, [cards]);

  const stages = [
    { name: 'Apprentice', count: stageCounts.apprentice, color: stageColors.Apprentice, icon: Star },
    { name: 'Guru', count: stageCounts.guru, color: stageColors.Guru, icon: Sparkles },
    { name: 'Master', count: stageCounts.master, color: stageColors.Master, icon: Crown },
    { name: 'Enlightened', count: stageCounts.enlightened, color: stageColors.Enlightened, icon: Sun },
    { name: 'Burned', count: stageCounts.burned, color: stageColors.Burned, icon: Flame },
  ];

  const total = cards.length;

  return (
    <div className={cn('space-y-4', className)}>
      {/* Stage bars */}
      <div className="flex h-4 rounded-full overflow-hidden bg-muted">
        {stages.map((stage) => {
          const percentage = total > 0 ? (stage.count / total) * 100 : 0;
          if (percentage === 0) return null;

          return (
            <div
              key={stage.name}
              className={cn(
                'transition-all duration-500',
                stage.name === 'Apprentice' && 'bg-pink-500',
                stage.name === 'Guru' && 'bg-purple-500',
                stage.name === 'Master' && 'bg-blue-500',
                stage.name === 'Enlightened' && 'bg-cyan-500',
                stage.name === 'Burned' && 'bg-amber-500',
              )}
              style={{ width: `${percentage}%` }}
              title={`${stage.name}: ${stage.count} (${Math.round(percentage)}%)`}
            />
          );
        })}
      </div>

      {/* Stage counts */}
      <div className="grid grid-cols-5 gap-2 text-center">
        {stages.map((stage) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.name}
              className={cn(
                'p-2 rounded-lg border',
                stage.color.bg,
                stage.color.border,
              )}
            >
              <Icon className={cn('h-5 w-5 mx-auto mb-1', stage.color.text)} />
              <div className={cn('text-lg font-bold', stage.color.text)}>
                {stage.count}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {stage.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Compact stage indicator (just shows the stage icon with tooltip)
 */
export function SRSStageIcon({
  card,
  className,
}: {
  card: SRSCard;
  className?: string;
}) {
  const stage = getStageFromCard(card);
  const baseName = getBaseStageName(stage);
  const colors = stageColors[baseName];
  const Icon = stageIcons[baseName];

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center w-6 h-6 rounded-full',
        colors.bg,
        colors.text,
        className
      )}
      title={stage}
    >
      <Icon className="h-3.5 w-3.5" />
    </span>
  );
}
