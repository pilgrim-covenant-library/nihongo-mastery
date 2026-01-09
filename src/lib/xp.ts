/**
 * XP & Leveling System
 *
 * Provides experience points tracking, level calculation,
 * streak bonuses, and level titles for gamification.
 */

import {
  LEVEL_THRESHOLDS,
  XP_REWARDS,
  UserStats,
  LevelTitle,
} from '@/types/gamification';

/**
 * Calculate level from XP
 */
export function calculateLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
}

/**
 * Get XP needed for next level
 */
export function getXPForNextLevel(currentLevel: number): number {
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    // For levels beyond our threshold table, use exponential growth
    const lastThreshold = LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
    const levelsAbove = currentLevel - LEVEL_THRESHOLDS.length;
    return Math.round(lastThreshold * Math.pow(1.1, levelsAbove + 1));
  }
  return LEVEL_THRESHOLDS[currentLevel];
}

/**
 * Get XP for current level start
 */
export function getXPForCurrentLevel(level: number): number {
  if (level <= 1) return 0;
  return LEVEL_THRESHOLDS[level - 1] || 0;
}

/**
 * Get progress within current level (0-100%)
 */
export function getLevelProgress(xp: number): number {
  const level = calculateLevel(xp);
  const currentLevelXP = getXPForCurrentLevel(level);
  const nextLevelXP = getXPForNextLevel(level);

  const xpIntoLevel = xp - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;

  return Math.min(100, Math.round((xpIntoLevel / xpNeeded) * 100));
}

/**
 * Get XP remaining to next level
 */
export function getXPToNextLevel(xp: number): number {
  const level = calculateLevel(xp);
  const nextLevelXP = getXPForNextLevel(level);
  return Math.max(0, nextLevelXP - xp);
}

/**
 * Award XP for an action
 */
export function awardXP(
  stats: UserStats,
  action: keyof typeof XP_REWARDS,
  multiplier: number = 1
): { newStats: UserStats; xpGained: number; leveledUp: boolean; newLevel?: number } {
  const baseXP = XP_REWARDS[action];
  const xpGained = Math.round(baseXP * multiplier);
  const oldLevel = stats.level;
  const newXP = stats.xp + xpGained;
  const newLevel = calculateLevel(newXP);

  return {
    newStats: {
      ...stats,
      xp: newXP,
      level: newLevel,
    },
    xpGained,
    leveledUp: newLevel > oldLevel,
    newLevel: newLevel > oldLevel ? newLevel : undefined,
  };
}

/**
 * Award custom XP amount (e.g., for achievements)
 */
export function awardCustomXP(
  stats: UserStats,
  amount: number
): { newStats: UserStats; leveledUp: boolean; newLevel?: number } {
  const oldLevel = stats.level;
  const newXP = stats.xp + amount;
  const newLevel = calculateLevel(newXP);

  return {
    newStats: {
      ...stats,
      xp: newXP,
      level: newLevel,
    },
    leveledUp: newLevel > oldLevel,
    newLevel: newLevel > oldLevel ? newLevel : undefined,
  };
}

/**
 * Check and update streak
 */
export function updateStreak(stats: UserStats): UserStats {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!stats.lastStudyDate) {
    // First study session
    return {
      ...stats,
      streak: 1,
      longestStreak: Math.max(1, stats.longestStreak),
      lastStudyDate: today,
    };
  }

  const lastStudy = new Date(stats.lastStudyDate);
  lastStudy.setHours(0, 0, 0, 0);

  const daysDiff = Math.floor(
    (today.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysDiff === 0) {
    // Already studied today
    return stats;
  } else if (daysDiff === 1) {
    // Consecutive day - increase streak
    const newStreak = stats.streak + 1;
    return {
      ...stats,
      streak: newStreak,
      longestStreak: Math.max(newStreak, stats.longestStreak),
      lastStudyDate: today,
    };
  } else {
    // Streak broken - reset to 1
    return {
      ...stats,
      streak: 1,
      lastStudyDate: today,
    };
  }
}

/**
 * Calculate streak bonus multiplier
 * Higher streaks give bonus XP, capped at 2x
 *
 * Day 1: 1.0x
 * Days 2-7: +5% per day (up to 1.30x at day 7)
 * Days 8-30: +2% per day (up to 1.76x at day 30)
 * Days 31+: +1% per day, capped at 2.0x
 */
export function getStreakMultiplier(streak: number): number {
  if (streak <= 1) return 1;
  if (streak <= 7) return 1 + (streak - 1) * 0.05;
  if (streak <= 30) return 1.3 + (streak - 7) * 0.02;
  return Math.min(2.0, 1.76 + (streak - 30) * 0.01);
}

/**
 * Format streak multiplier for display
 */
export function formatStreakMultiplier(streak: number): string {
  const multiplier = getStreakMultiplier(streak);
  if (multiplier === 1) return '';
  return `${Math.round(multiplier * 100)}%`;
}

/**
 * Get title for level
 */
export function getLevelTitle(level: number): LevelTitle {
  if (level <= 5) return 'Novice';
  if (level <= 10) return 'Student';
  if (level <= 15) return 'Apprentice';
  if (level <= 20) return 'Scholar';
  if (level <= 25) return 'Linguist';
  if (level <= 30) return 'Expert';
  if (level <= 40) return 'Master';
  if (level <= 50) return 'Sage';
  return 'Grandmaster';
}

/**
 * Get color for level title
 */
export function getLevelTitleColor(level: number): string {
  const title = getLevelTitle(level);
  switch (title) {
    case 'Novice':
      return 'text-gray-500';
    case 'Student':
      return 'text-green-500';
    case 'Apprentice':
      return 'text-blue-500';
    case 'Scholar':
      return 'text-indigo-500';
    case 'Linguist':
      return 'text-purple-500';
    case 'Expert':
      return 'text-pink-500';
    case 'Master':
      return 'text-orange-500';
    case 'Sage':
      return 'text-amber-500';
    case 'Grandmaster':
      return 'text-red-500';
    default:
      return 'text-gray-500';
  }
}

/**
 * Create initial user stats
 */
export function createInitialStats(): UserStats {
  return {
    xp: 0,
    level: 1,
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
    achievements: [],
    wordsLearned: 0,
    kanjiLearned: 0,
    lessonsCompleted: 0,
    totalReviews: 0,
    correctReviews: 0,
    totalStudyMinutes: 0,
  };
}

/**
 * Format XP for display
 */
export function formatXP(xp: number): string {
  if (xp >= 1000000) {
    return `${(xp / 1000000).toFixed(1)}M`;
  }
  if (xp >= 1000) {
    return `${(xp / 1000).toFixed(1)}K`;
  }
  return xp.toString();
}

/**
 * Calculate accuracy percentage
 */
export function calculateAccuracy(stats: UserStats): number {
  if (stats.totalReviews === 0) return 0;
  return Math.round((stats.correctReviews / stats.totalReviews) * 100);
}
