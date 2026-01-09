/**
 * WeakAreas Component - Shows user's weak areas based on SRS performance
 *
 * Analyzes review history to identify:
 * - Content types with lowest accuracy
 * - Most-failed items (leeches)
 * - Areas needing attention
 */

'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SRSCard } from '@/types/srs';
import { cn } from '@/lib/utils';
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Target,
  BookOpen,
  Type,
  MessageSquare,
  Puzzle,
  Languages,
  RefreshCcw,
} from 'lucide-react';
import Link from 'next/link';

interface WeakAreasProps {
  cards: SRSCard[];
  className?: string;
}

interface CategoryStats {
  type: SRSCard['contentType'];
  total: number;
  reviewed: number;
  correct: number;
  lapses: number;
  leeches: number;
  accuracy: number;
}

const categoryIcons: Record<SRSCard['contentType'], React.ComponentType<{ className?: string }>> = {
  vocabulary: BookOpen,
  grammar: Languages,
  particle: Puzzle,
  kana: Type,
  kanji: Type,
  sentence: MessageSquare,
};

const categoryLabels: Record<SRSCard['contentType'], string> = {
  vocabulary: 'Vocabulary',
  grammar: 'Grammar',
  particle: 'Particles',
  kana: 'Kana',
  kanji: 'Kanji',
  sentence: 'Sentences',
};

const categoryColors: Record<SRSCard['contentType'], string> = {
  vocabulary: 'bg-blue-500',
  grammar: 'bg-purple-500',
  particle: 'bg-green-500',
  kana: 'bg-rose-500',
  kanji: 'bg-orange-500',
  sentence: 'bg-teal-500',
};

/**
 * Calculate statistics per content type
 */
function calculateCategoryStats(cards: SRSCard[]): CategoryStats[] {
  const statsMap = new Map<SRSCard['contentType'], CategoryStats>();

  // Initialize all categories
  const types: SRSCard['contentType'][] = ['vocabulary', 'grammar', 'particle', 'kana', 'kanji', 'sentence'];
  types.forEach((type) => {
    statsMap.set(type, {
      type,
      total: 0,
      reviewed: 0,
      correct: 0,
      lapses: 0,
      leeches: 0,
      accuracy: 0,
    });
  });

  // Aggregate data
  cards.forEach((card) => {
    const stats = statsMap.get(card.contentType);
    if (!stats) return;

    stats.total += 1;
    stats.lapses += card.lapses;
    if (card.isLeech) stats.leeches += 1;

    // Count reviews and correct responses from review logs
    if (card.reviewLogs && card.reviewLogs.length > 0) {
      stats.reviewed += card.reviewLogs.length;
      // Good (3) and Easy (4) are considered correct
      stats.correct += card.reviewLogs.filter((log) => log.rating >= 3).length;
    }
  });

  // Calculate accuracy
  const result: CategoryStats[] = [];
  statsMap.forEach((stats) => {
    if (stats.total > 0) {
      stats.accuracy = stats.reviewed > 0 ? Math.round((stats.correct / stats.reviewed) * 100) : 0;
      result.push(stats);
    }
  });

  // Sort by accuracy (weakest first)
  return result.sort((a, b) => {
    // Put categories with data first
    if (a.reviewed === 0 && b.reviewed > 0) return 1;
    if (b.reviewed === 0 && a.reviewed > 0) return -1;
    return a.accuracy - b.accuracy;
  });
}

/**
 * Get the worst performing items (most lapses)
 */
function getWorstItems(cards: SRSCard[], limit = 5): SRSCard[] {
  return [...cards]
    .filter((card) => card.lapses > 0)
    .sort((a, b) => b.lapses - a.lapses)
    .slice(0, limit);
}

export function WeakAreas({ cards, className }: WeakAreasProps) {
  const categoryStats = useMemo(() => calculateCategoryStats(cards), [cards]);
  const worstItems = useMemo(() => getWorstItems(cards, 5), [cards]);
  const leechCards = useMemo(() => cards.filter((c) => c.isLeech), [cards]);

  // Get weakest category (with at least some reviews)
  const weakestCategory = useMemo(() => {
    return categoryStats.find((s) => s.reviewed > 0);
  }, [categoryStats]);

  // Overall stats
  const totalReviews = categoryStats.reduce((sum, s) => sum + s.reviewed, 0);
  const totalCorrect = categoryStats.reduce((sum, s) => sum + s.correct, 0);
  const overallAccuracy = totalReviews > 0 ? Math.round((totalCorrect / totalReviews) * 100) : 0;

  if (cards.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Weak Areas
          </CardTitle>
          <CardDescription>Start reviewing to see your weak areas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>No review data yet.</p>
            <Button asChild className="mt-4">
              <Link href="/review">Start Reviewing</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Overview Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Performance Overview
          </CardTitle>
          <CardDescription>
            {overallAccuracy}% overall accuracy across {totalReviews} reviews
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Overall Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Accuracy</span>
                <span className={cn(
                  'font-medium',
                  overallAccuracy >= 80 ? 'text-green-600' :
                  overallAccuracy >= 60 ? 'text-yellow-600' : 'text-red-600'
                )}>
                  {overallAccuracy}%
                </span>
              </div>
              <Progress value={overallAccuracy} className="h-2" />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="text-center">
                <div className="text-2xl font-bold">{cards.length}</div>
                <div className="text-xs text-muted-foreground">Total Cards</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{leechCards.length}</div>
                <div className="text-xs text-muted-foreground">Leeches</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{totalReviews}</div>
                <div className="text-xs text-muted-foreground">Reviews</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">By Category</CardTitle>
          {weakestCategory && weakestCategory.accuracy < 70 && (
            <CardDescription className="flex items-center gap-1 text-yellow-600">
              <AlertTriangle className="h-4 w-4" />
              Focus on {categoryLabels[weakestCategory.type]} ({weakestCategory.accuracy}% accuracy)
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {categoryStats.map((stats) => {
              const Icon = categoryIcons[stats.type];
              const hasData = stats.reviewed > 0;

              return (
                <div key={stats.type} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span>{categoryLabels[stats.type]}</span>
                      <Badge variant="secondary" className="text-xs">
                        {stats.total} cards
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {hasData ? (
                        <>
                          <span className={cn(
                            'font-medium',
                            stats.accuracy >= 80 ? 'text-green-600' :
                            stats.accuracy >= 60 ? 'text-yellow-600' : 'text-red-600'
                          )}>
                            {stats.accuracy}%
                          </span>
                          {stats.accuracy >= 80 ? (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          ) : stats.accuracy < 60 ? (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          ) : null}
                        </>
                      ) : (
                        <span className="text-muted-foreground">No data</span>
                      )}
                    </div>
                  </div>
                  <Progress
                    value={hasData ? stats.accuracy : 0}
                    className={cn('h-1.5', !hasData && 'opacity-30')}
                  />
                  {stats.leeches > 0 && (
                    <div className="text-xs text-yellow-600">
                      {stats.leeches} leech{stats.leeches !== 1 ? 'es' : ''} need attention
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Most Difficult Items */}
      {worstItems.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              Most Difficult Items
            </CardTitle>
            <CardDescription>
              Items with the most lapses - consider using different mnemonics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {worstItems.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        categoryColors[card.contentType],
                        'text-white border-0'
                      )}
                    >
                      {categoryLabels[card.contentType]}
                    </Badge>
                    <span className="font-mono text-sm">{card.contentId}</span>
                    {card.isLeech && (
                      <Badge variant="destructive" className="text-xs">
                        Leech
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {card.lapses} lapse{card.lapses !== 1 ? 's' : ''}
                  </div>
                </div>
              ))}
            </div>

            {leechCards.length > 0 && (
              <Button asChild variant="outline" className="w-full mt-4">
                <Link href="/review?type=leech">
                  <RefreshCcw className="h-4 w-4 mr-2" />
                  Review Leeches ({leechCards.length})
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {weakestCategory && weakestCategory.accuracy < 80 && (
        <Card className="border-yellow-200 dark:border-yellow-900 bg-yellow-50/50 dark:bg-yellow-950/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {weakestCategory.accuracy < 60 && (
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>
                    Your {categoryLabels[weakestCategory.type].toLowerCase()} accuracy is low ({weakestCategory.accuracy}%).
                    Consider reviewing the lesson content before continuing SRS reviews.
                  </span>
                </li>
              )}
              {leechCards.length >= 3 && (
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>
                    You have {leechCards.length} leech cards. Try creating personal mnemonics or
                    using example sentences to reinforce these items.
                  </span>
                </li>
              )}
              {overallAccuracy < 70 && (
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>
                    Consider reducing new cards per day until your review accuracy improves above 70%.
                  </span>
                </li>
              )}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
