/**
 * Gamification Types - Achievements, XP, and User Stats
 */

// XP reward amounts for various actions
export const XP_REWARDS = {
  REVIEW_CORRECT: 10,
  REVIEW_HARD: 5,
  LESSON_COMPLETE: 50,
  MODULE_COMPLETE: 200,
  LEVEL_UP: 100,
  PERFECT_SESSION: 25,
  STREAK_DAY: 15,
  QUEST_COMPLETE: 30,
} as const;

// Level thresholds - XP needed to reach each level
export const LEVEL_THRESHOLDS = [
  0,      // Level 1
  100,    // Level 2
  250,    // Level 3
  500,    // Level 4
  850,    // Level 5
  1300,   // Level 6
  1900,   // Level 7
  2650,   // Level 8
  3550,   // Level 9
  4600,   // Level 10
  5800,   // Level 11
  7200,   // Level 12
  8800,   // Level 13
  10600,  // Level 14
  12600,  // Level 15
  14900,  // Level 16
  17500,  // Level 17
  20400,  // Level 18
  23600,  // Level 19
  27200,  // Level 20
  31200,  // Level 21
  35600,  // Level 22
  40500,  // Level 23
  45900,  // Level 24
  51800,  // Level 25
];

// Achievement condition types
export type AchievementCondition =
  | { type: 'words_learned'; count: number }
  | { type: 'kanji_learned'; count: number }
  | { type: 'lessons_completed'; count: number }
  | { type: 'streak_days'; count: number }
  | { type: 'reviews_count'; count: number }
  | { type: 'perfect_session' }
  | { type: 'level_reached'; level: number }
  | { type: 'jlpt_level'; level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' }
  | { type: 'speed_session'; reviews: number; minutes: number }
  | { type: 'time_studied'; hours: number }
  | { type: 'early_bird' } // Study before 7am
  | { type: 'night_owl' }; // Study after 10pm

// Achievement definition
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpBonus: number;
  condition: AchievementCondition;
  category: 'learning' | 'streak' | 'mastery' | 'special';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

// User's gamification stats
export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastStudyDate: Date | null;
  achievements: string[]; // IDs of unlocked achievements
  wordsLearned: number;
  kanjiLearned: number;
  lessonsCompleted: number;
  totalReviews: number;
  correctReviews: number;
  totalStudyMinutes: number;
}

// Quest definition
export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  icon: string;
  target: number;
  current: number;
  xpReward: number;
  type: 'reviews' | 'lessons' | 'accuracy' | 'streak' | 'time';
  completed: boolean;
  expiresAt: Date;
}

// Level title based on level number
export type LevelTitle =
  | 'Novice'
  | 'Student'
  | 'Apprentice'
  | 'Scholar'
  | 'Linguist'
  | 'Expert'
  | 'Master'
  | 'Sage'
  | 'Grandmaster';

// Achievement unlock event
export interface AchievementUnlock {
  achievement: Achievement;
  unlockedAt: Date;
  xpBefore: number;
  xpAfter: number;
}
