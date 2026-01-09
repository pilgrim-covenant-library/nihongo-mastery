/**
 * Achievements - Japanese learning achievements
 *
 * Achievements provide motivation through:
 * - Milestone tracking (words, kanji, lessons)
 * - Streak rewards
 * - Special accomplishments
 */

import { Achievement, UserStats, AchievementCondition } from '@/types/gamification';

export const ACHIEVEMENTS: Achievement[] = [
  // Learning milestones
  {
    id: 'first-steps',
    name: 'First Steps',
    description: 'Learn your first 10 words',
    icon: '👣',
    xpBonus: 50,
    condition: { type: 'words_learned', count: 10 },
    category: 'learning',
    rarity: 'common',
  },
  {
    id: 'vocabulary-builder',
    name: 'Vocabulary Builder',
    description: 'Learn 100 words',
    icon: '📚',
    xpBonus: 200,
    condition: { type: 'words_learned', count: 100 },
    category: 'learning',
    rarity: 'uncommon',
  },
  {
    id: 'word-collector',
    name: 'Word Collector',
    description: 'Learn 500 words',
    icon: '📖',
    xpBonus: 500,
    condition: { type: 'words_learned', count: 500 },
    category: 'learning',
    rarity: 'rare',
  },
  {
    id: 'lexicon-master',
    name: 'Lexicon Master',
    description: 'Learn 1000 words',
    icon: '👑',
    xpBonus: 1000,
    condition: { type: 'words_learned', count: 1000 },
    category: 'learning',
    rarity: 'epic',
  },

  // Kanji achievements
  {
    id: 'kanji-apprentice',
    name: 'Kanji Apprentice',
    description: 'Learn 25 kanji',
    icon: '漢',
    xpBonus: 100,
    condition: { type: 'kanji_learned', count: 25 },
    category: 'learning',
    rarity: 'common',
  },
  {
    id: 'kanji-scholar',
    name: 'Kanji Scholar',
    description: 'Learn 100 kanji (N5 complete!)',
    icon: '字',
    xpBonus: 300,
    condition: { type: 'kanji_learned', count: 100 },
    category: 'learning',
    rarity: 'uncommon',
  },
  {
    id: 'kanji-master',
    name: 'Kanji Master',
    description: 'Learn 500 kanji',
    icon: '🎌',
    xpBonus: 800,
    condition: { type: 'kanji_learned', count: 500 },
    category: 'learning',
    rarity: 'rare',
  },

  // Lesson achievements
  {
    id: 'first-lesson',
    name: 'First Lesson',
    description: 'Complete your first lesson',
    icon: '🎯',
    xpBonus: 25,
    condition: { type: 'lessons_completed', count: 1 },
    category: 'learning',
    rarity: 'common',
  },
  {
    id: 'dedicated-learner',
    name: 'Dedicated Learner',
    description: 'Complete 10 lessons',
    icon: '📝',
    xpBonus: 150,
    condition: { type: 'lessons_completed', count: 10 },
    category: 'learning',
    rarity: 'uncommon',
  },
  {
    id: 'lesson-champion',
    name: 'Lesson Champion',
    description: 'Complete 50 lessons',
    icon: '🏆',
    xpBonus: 400,
    condition: { type: 'lessons_completed', count: 50 },
    category: 'learning',
    rarity: 'rare',
  },

  // Streak achievements
  {
    id: 'getting-started',
    name: 'Getting Started',
    description: 'Study 3 days in a row',
    icon: '🔥',
    xpBonus: 30,
    condition: { type: 'streak_days', count: 3 },
    category: 'streak',
    rarity: 'common',
  },
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '💪',
    xpBonus: 100,
    condition: { type: 'streak_days', count: 7 },
    category: 'streak',
    rarity: 'uncommon',
  },
  {
    id: 'fortnight-focus',
    name: 'Fortnight Focus',
    description: 'Maintain a 14-day streak',
    icon: '⚡',
    xpBonus: 200,
    condition: { type: 'streak_days', count: 14 },
    category: 'streak',
    rarity: 'uncommon',
  },
  {
    id: 'month-master',
    name: 'Month Master',
    description: 'Maintain a 30-day streak',
    icon: '🌟',
    xpBonus: 500,
    condition: { type: 'streak_days', count: 30 },
    category: 'streak',
    rarity: 'rare',
  },
  {
    id: 'dedication-royalty',
    name: 'Dedication Royalty',
    description: 'Maintain a 100-day streak',
    icon: '👸',
    xpBonus: 2000,
    condition: { type: 'streak_days', count: 100 },
    category: 'streak',
    rarity: 'legendary',
  },

  // Review achievements
  {
    id: 'review-rookie',
    name: 'Review Rookie',
    description: 'Complete 50 reviews',
    icon: '🔄',
    xpBonus: 50,
    condition: { type: 'reviews_count', count: 50 },
    category: 'mastery',
    rarity: 'common',
  },
  {
    id: 'review-regular',
    name: 'Review Regular',
    description: 'Complete 500 reviews',
    icon: '🎯',
    xpBonus: 200,
    condition: { type: 'reviews_count', count: 500 },
    category: 'mastery',
    rarity: 'uncommon',
  },
  {
    id: 'review-master',
    name: 'Review Master',
    description: 'Complete 2000 reviews',
    icon: '🏅',
    xpBonus: 500,
    condition: { type: 'reviews_count', count: 2000 },
    category: 'mastery',
    rarity: 'rare',
  },
  {
    id: 'review-legend',
    name: 'Review Legend',
    description: 'Complete 10000 reviews',
    icon: '🌟',
    xpBonus: 2000,
    condition: { type: 'reviews_count', count: 10000 },
    category: 'mastery',
    rarity: 'legendary',
  },

  // Special achievements
  {
    id: 'perfect-session',
    name: 'Perfect Score',
    description: 'Complete a review session with 100% accuracy',
    icon: '💯',
    xpBonus: 100,
    condition: { type: 'perfect_session' },
    category: 'special',
    rarity: 'uncommon',
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Complete 30 reviews in under 5 minutes',
    icon: '⚡',
    xpBonus: 75,
    condition: { type: 'speed_session', reviews: 30, minutes: 5 },
    category: 'special',
    rarity: 'rare',
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Study before 7:00 AM',
    icon: '🌅',
    xpBonus: 50,
    condition: { type: 'early_bird' },
    category: 'special',
    rarity: 'uncommon',
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Study after 10:00 PM',
    icon: '🦉',
    xpBonus: 50,
    condition: { type: 'night_owl' },
    category: 'special',
    rarity: 'uncommon',
  },

  // JLPT Level achievements
  {
    id: 'n5-ready',
    name: 'N5 Ready',
    description: 'Complete all N5 content',
    icon: '🎌',
    xpBonus: 500,
    condition: { type: 'jlpt_level', level: 'N5' },
    category: 'mastery',
    rarity: 'rare',
  },
  {
    id: 'n4-ready',
    name: 'N4 Ready',
    description: 'Complete all N4 content',
    icon: '🏯',
    xpBonus: 800,
    condition: { type: 'jlpt_level', level: 'N4' },
    category: 'mastery',
    rarity: 'epic',
  },
  {
    id: 'n3-ready',
    name: 'N3 Ready',
    description: 'Complete all N3 content',
    icon: '🗾',
    xpBonus: 1200,
    condition: { type: 'jlpt_level', level: 'N3' },
    category: 'mastery',
    rarity: 'epic',
  },

  // Level achievements
  {
    id: 'level-10',
    name: 'Rising Star',
    description: 'Reach level 10',
    icon: '⭐',
    xpBonus: 100,
    condition: { type: 'level_reached', level: 10 },
    category: 'mastery',
    rarity: 'uncommon',
  },
  {
    id: 'level-25',
    name: 'Expert Status',
    description: 'Reach level 25',
    icon: '💎',
    xpBonus: 300,
    condition: { type: 'level_reached', level: 25 },
    category: 'mastery',
    rarity: 'rare',
  },

  // Study time achievements
  {
    id: 'study-5-hours',
    name: 'Time Well Spent',
    description: 'Study for 5 total hours',
    icon: '⏰',
    xpBonus: 100,
    condition: { type: 'time_studied', hours: 5 },
    category: 'mastery',
    rarity: 'common',
  },
  {
    id: 'study-50-hours',
    name: 'Dedicated Student',
    description: 'Study for 50 total hours',
    icon: '📅',
    xpBonus: 500,
    condition: { type: 'time_studied', hours: 50 },
    category: 'mastery',
    rarity: 'rare',
  },
];

/**
 * Check which achievements have been earned based on current stats
 */
export function checkAchievements(
  stats: UserStats,
  additionalData?: {
    sessionStats?: { reviews: number; duration: number; isPerfect: boolean };
    currentHour?: number;
  }
): Achievement[] {
  const earnedAchievements: Achievement[] = [];

  for (const achievement of ACHIEVEMENTS) {
    // Skip already unlocked achievements
    if (stats.achievements.includes(achievement.id)) continue;

    const { condition } = achievement;
    let earned = false;

    switch (condition.type) {
      case 'words_learned':
        earned = stats.wordsLearned >= condition.count;
        break;

      case 'kanji_learned':
        earned = stats.kanjiLearned >= condition.count;
        break;

      case 'lessons_completed':
        earned = stats.lessonsCompleted >= condition.count;
        break;

      case 'streak_days':
        earned = stats.streak >= condition.count;
        break;

      case 'reviews_count':
        earned = stats.totalReviews >= condition.count;
        break;

      case 'perfect_session':
        earned = additionalData?.sessionStats?.isPerfect ?? false;
        break;

      case 'level_reached':
        earned = stats.level >= condition.level;
        break;

      case 'speed_session':
        if (additionalData?.sessionStats) {
          const { reviews, duration } = additionalData.sessionStats;
          const minutes = duration / (1000 * 60);
          earned = reviews >= condition.reviews && minutes <= condition.minutes;
        }
        break;

      case 'time_studied':
        earned = stats.totalStudyMinutes >= condition.hours * 60;
        break;

      case 'early_bird':
        const hour = additionalData?.currentHour ?? new Date().getHours();
        earned = hour < 7;
        break;

      case 'night_owl':
        const nightHour = additionalData?.currentHour ?? new Date().getHours();
        earned = nightHour >= 22;
        break;

      case 'jlpt_level':
        // This would need integration with content completion tracking
        // For now, we'll skip this check
        break;
    }

    if (earned) {
      earnedAchievements.push(achievement);
    }
  }

  return earnedAchievements;
}

/**
 * Get achievement by ID
 */
export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}

/**
 * Get all achievements with unlock status
 */
export function getAchievementsWithStatus(
  unlockedIds: string[]
): (Achievement & { unlocked: boolean })[] {
  return ACHIEVEMENTS.map((achievement) => ({
    ...achievement,
    unlocked: unlockedIds.includes(achievement.id),
  }));
}

/**
 * Get achievements by category
 */
export function getAchievementsByCategory(
  category: Achievement['category'],
  unlockedIds: string[]
): (Achievement & { unlocked: boolean })[] {
  return ACHIEVEMENTS.filter((a) => a.category === category).map((achievement) => ({
    ...achievement,
    unlocked: unlockedIds.includes(achievement.id),
  }));
}

/**
 * Calculate total XP bonus from achievements
 */
export function calculateAchievementXP(unlockedIds: string[]): number {
  return ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id)).reduce(
    (sum, a) => sum + a.xpBonus,
    0
  );
}

/**
 * Get rarity color for achievement display
 */
export function getRarityColor(rarity: Achievement['rarity']): string {
  switch (rarity) {
    case 'common':
      return 'text-gray-500';
    case 'uncommon':
      return 'text-green-500';
    case 'rare':
      return 'text-blue-500';
    case 'epic':
      return 'text-purple-500';
    case 'legendary':
      return 'text-amber-500';
    default:
      return 'text-gray-500';
  }
}

/**
 * Get rarity background for achievement display
 */
export function getRarityBackground(rarity: Achievement['rarity']): string {
  switch (rarity) {
    case 'common':
      return 'bg-gray-100 dark:bg-gray-800';
    case 'uncommon':
      return 'bg-green-100 dark:bg-green-900/30';
    case 'rare':
      return 'bg-blue-100 dark:bg-blue-900/30';
    case 'epic':
      return 'bg-purple-100 dark:bg-purple-900/30';
    case 'legendary':
      return 'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30';
    default:
      return 'bg-gray-100 dark:bg-gray-800';
  }
}
