'use client';

/**
 * Achievements Page - Showcase all achievements and progress
 *
 * Features:
 * - Categorized achievement display
 * - Rarity-based styling
 * - Progress tracking
 * - Total XP earned from achievements
 */

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  ACHIEVEMENTS,
  getAchievementsWithStatus,
  getAchievementsByCategory,
  calculateAchievementXP,
  getRarityColor,
  getRarityBackground,
} from '@/lib/achievements';
import { Achievement } from '@/types/gamification';
import { createInitialStats } from '@/lib/xp';
import {
  Trophy,
  Lock,
  Star,
  ArrowLeft,
  Flame,
  BookOpen,
  Sparkles,
  Crown,
} from 'lucide-react';
import Link from 'next/link';

const CATEGORY_INFO: Record<
  Achievement['category'],
  { label: string; icon: typeof Trophy; description: string }
> = {
  learning: {
    label: 'Learning',
    icon: BookOpen,
    description: 'Achievements for vocabulary, kanji, and lesson milestones',
  },
  streak: {
    label: 'Streaks',
    icon: Flame,
    description: 'Rewards for consistent daily study',
  },
  mastery: {
    label: 'Mastery',
    icon: Crown,
    description: 'Achievements for reviews and JLPT progress',
  },
  special: {
    label: 'Special',
    icon: Sparkles,
    description: 'Unique achievements for special accomplishments',
  },
};

const RARITY_LABELS: Record<Achievement['rarity'], string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

export default function AchievementsPage() {
  const router = useRouter();
  const { user, profile, isLoading } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState<Achievement['category'] | 'all'>('all');

  // Demo data - in production this would come from user stats
  const unlockedAchievements = useMemo(() => {
    // For demo, unlock some achievements based on mock stats
    const mockUnlocked = ['first-steps', 'first-lesson', 'getting-started', 'review-rookie'];
    return mockUnlocked;
  }, []);

  const achievementsWithStatus = useMemo(() => {
    return getAchievementsWithStatus(unlockedAchievements);
  }, [unlockedAchievements]);

  const stats = useMemo(() => {
    const total = ACHIEVEMENTS.length;
    const unlocked = unlockedAchievements.length;
    const xpEarned = calculateAchievementXP(unlockedAchievements);
    const totalXpPossible = ACHIEVEMENTS.reduce((sum, a) => sum + a.xpBonus, 0);

    const byRarity = {
      common: ACHIEVEMENTS.filter((a) => a.rarity === 'common').length,
      uncommon: ACHIEVEMENTS.filter((a) => a.rarity === 'uncommon').length,
      rare: ACHIEVEMENTS.filter((a) => a.rarity === 'rare').length,
      epic: ACHIEVEMENTS.filter((a) => a.rarity === 'epic').length,
      legendary: ACHIEVEMENTS.filter((a) => a.rarity === 'legendary').length,
    };

    const unlockedByRarity = {
      common: unlockedAchievements.filter((id) =>
        ACHIEVEMENTS.find((a) => a.id === id)?.rarity === 'common'
      ).length,
      uncommon: unlockedAchievements.filter((id) =>
        ACHIEVEMENTS.find((a) => a.id === id)?.rarity === 'uncommon'
      ).length,
      rare: unlockedAchievements.filter((id) =>
        ACHIEVEMENTS.find((a) => a.id === id)?.rarity === 'rare'
      ).length,
      epic: unlockedAchievements.filter((id) =>
        ACHIEVEMENTS.find((a) => a.id === id)?.rarity === 'epic'
      ).length,
      legendary: unlockedAchievements.filter((id) =>
        ACHIEVEMENTS.find((a) => a.id === id)?.rarity === 'legendary'
      ).length,
    };

    return { total, unlocked, xpEarned, totalXpPossible, byRarity, unlockedByRarity };
  }, [unlockedAchievements]);

  const filteredAchievements = useMemo(() => {
    if (selectedCategory === 'all') {
      return achievementsWithStatus;
    }
    return achievementsWithStatus.filter((a) => a.category === selectedCategory);
  }, [achievementsWithStatus, selectedCategory]);

  // Sort: unlocked first, then by rarity (legendary to common)
  const sortedAchievements = useMemo(() => {
    const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 };
    return [...filteredAchievements].sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return rarityOrder[a.rarity] - rarityOrder[b.rarity];
    });
  }, [filteredAchievements]);

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Trophy className="h-8 w-8 text-amber-500" />
                Achievements
              </h1>
              <p className="text-muted-foreground">
                Track your progress and unlock rewards
              </p>
            </div>
          </div>
        </div>

        {/* Stats overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Progress</CardDescription>
              <CardTitle className="text-2xl">
                {stats.unlocked} / {stats.total}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress
                value={(stats.unlocked / stats.total) * 100}
                className="h-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {Math.round((stats.unlocked / stats.total) * 100)}% complete
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>XP from Achievements</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-500" />
                {stats.xpEarned.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {stats.totalXpPossible.toLocaleString()} XP possible
              </p>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardDescription>By Rarity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {(['common', 'uncommon', 'rare', 'epic', 'legendary'] as const).map((rarity) => (
                  <div key={rarity} className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        getRarityColor(rarity)
                      )}
                    >
                      {RARITY_LABELS[rarity]}
                    </Badge>
                    <span className="text-sm">
                      {stats.unlockedByRarity[rarity]}/{stats.byRarity[rarity]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category tabs */}
        <Tabs
          value={selectedCategory}
          onValueChange={(v) => setSelectedCategory(v as Achievement['category'] | 'all')}
        >
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            {Object.entries(CATEGORY_INFO).map(([key, { label }]) => (
              <TabsTrigger key={key} value={key}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Category description */}
          {selectedCategory !== 'all' && (
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              {(() => {
                const Icon = CATEGORY_INFO[selectedCategory].icon;
                return <Icon className="h-4 w-4" />;
              })()}
              <span>{CATEGORY_INFO[selectedCategory].description}</span>
            </div>
          )}

          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedAchievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function AchievementCard({
  achievement,
}: {
  achievement: Achievement & { unlocked: boolean };
}) {
  const rarityColor = getRarityColor(achievement.rarity);
  const rarityBg = getRarityBackground(achievement.rarity);

  return (
    <Card
      className={cn(
        'transition-all duration-200',
        achievement.unlocked
          ? 'hover:shadow-md'
          : 'opacity-60 grayscale hover:opacity-80 hover:grayscale-0'
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className={cn(
              'w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0',
              achievement.unlocked ? rarityBg : 'bg-muted'
            )}
          >
            {achievement.unlocked ? (
              <span>{achievement.icon}</span>
            ) : (
              <Lock className="h-6 w-6 text-muted-foreground" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3
                className={cn(
                  'font-semibold truncate',
                  achievement.unlocked && rarityColor
                )}
              >
                {achievement.name}
              </h3>
              {achievement.unlocked && (
                <Badge variant="outline" className="shrink-0 text-xs bg-green-50 text-green-600 border-green-200">
                  Unlocked
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {achievement.description}
            </p>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className={cn('text-xs', rarityColor)}>
                {RARITY_LABELS[achievement.rarity]}
              </Badge>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-amber-600 font-medium">
                  +{achievement.xpBonus} XP
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
