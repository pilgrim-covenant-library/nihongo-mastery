/**
 * User profile, preferences, and progress types
 */

import { JLPTLevel, ContentCategory } from './content';

// User preferences
export interface UserPreferences {
  /** Target JLPT level */
  targetLevel: JLPTLevel;
  /** Daily study time goal (minutes) */
  dailyGoalMinutes: number;
  /** Preferred practice mix */
  practiceMix: {
    reading: number;    // Percentage
    grammar: number;
    listening: number;
    production: number;
  };
  /** Show Koine Greek lens by default */
  showGreekLens: boolean;
  /** Default speech style */
  defaultRegister: 'polite' | 'plain';
  /** Show romaji by default */
  showRomaji: boolean;
  /** Show furigana by default */
  showFurigana: boolean;
  /** Show English translations by default */
  showEnglish: boolean;
  /** Enable TTS audio */
  enableAudio: boolean;
  /** TTS speaking rate (0.5-2) */
  ttsRate: number;
  /** Review session length (number of cards) */
  reviewSessionLength: number;
  /** Enable notifications */
  enableNotifications: boolean;
  /** Theme */
  theme: 'light' | 'dark' | 'system';
}

// Default preferences
export const DEFAULT_PREFERENCES: UserPreferences = {
  targetLevel: 'N5',
  dailyGoalMinutes: 30,
  practiceMix: {
    reading: 30,
    grammar: 30,
    listening: 20,
    production: 20,
  },
  showGreekLens: true,
  defaultRegister: 'polite',
  showRomaji: true,
  showFurigana: true,
  showEnglish: true,
  enableAudio: true,
  ttsRate: 1.0,
  reviewSessionLength: 20,
  enableNotifications: true,
  theme: 'system',
};

// User profile
export interface UserProfile {
  /** Firebase UID */
  uid: string;
  /** Display name */
  displayName: string;
  /** Email */
  email: string;
  /** Profile photo URL */
  photoURL?: string;
  /** Account created timestamp */
  createdAt: Date;
  /** Last active timestamp */
  lastActiveAt: Date;
  /** Has completed onboarding */
  onboardingCompleted: boolean;
  /** User preferences */
  preferences: UserPreferences;
  /** Current streak (consecutive days) */
  currentStreak: number;
  /** Longest streak ever */
  longestStreak: number;
  /** Last study date (for streak calculation) */
  lastStudyDate?: string; // YYYY-MM-DD
  /** Total study time (minutes) */
  totalStudyMinutes: number;
}

// Lesson progress
export interface LessonProgress {
  lessonId: string;
  /** Started timestamp */
  startedAt?: Date;
  /** Completed timestamp */
  completedAt?: Date;
  /** Progress percentage (0-100) */
  progress: number;
  /** Time spent (minutes) */
  timeSpentMinutes: number;
  /** Practice accuracy for this lesson */
  accuracy: number;
  /** Number of attempts */
  attempts: number;
}

// Module progress
export interface ModuleProgress {
  moduleId: string;
  /** Lessons completed */
  lessonsCompleted: number;
  /** Total lessons */
  totalLessons: number;
  /** Overall progress percentage */
  progress: number;
  /** Average accuracy */
  averageAccuracy: number;
  /** Started timestamp */
  startedAt?: Date;
  /** Completed timestamp */
  completedAt?: Date;
}

// Level progress
export interface LevelProgress {
  level: JLPTLevel;
  /** Modules completed */
  modulesCompleted: number;
  /** Total modules */
  totalModules: number;
  /** Overall progress */
  progress: number;
  /** Vocabulary mastered */
  vocabularyMastered: number;
  /** Kanji mastered */
  kanjiMastered: number;
  /** Grammar points mastered */
  grammarMastered: number;
  /** Started timestamp */
  startedAt?: Date;
  /** Completed timestamp */
  completedAt?: Date;
}

// Overall user progress
export interface UserProgress {
  /** User ID */
  uid: string;
  /** Current level being studied */
  currentLevel: JLPTLevel;
  /** Current module ID */
  currentModuleId?: string;
  /** Current lesson ID */
  currentLessonId?: string;
  /** Progress by level */
  levelProgress: Record<JLPTLevel, LevelProgress>;
  /** Progress by module */
  moduleProgress: Record<string, ModuleProgress>;
  /** Progress by lesson */
  lessonProgress: Record<string, LessonProgress>;
  /** Skill accuracy by category */
  skillAccuracy: Record<ContentCategory, {
    correct: number;
    total: number;
    accuracy: number;
  }>;
  /** Last updated */
  updatedAt: Date;
}

// Study session record
export interface StudySession {
  id: string;
  uid: string;
  /** Session start time */
  startedAt: Date;
  /** Session end time */
  endedAt?: Date;
  /** Duration in minutes */
  durationMinutes: number;
  /** Activity type */
  type: 'lesson' | 'review' | 'practice';
  /** Items studied */
  itemsStudied: number;
  /** Correct answers */
  correctAnswers: number;
  /** XP earned */
  xpEarned: number;
  /** Lessons/reviews completed */
  content: {
    lessonIds?: string[];
    reviewCount?: number;
    practiceCount?: number;
  };
}

// Mistake log entry
export interface MistakeEntry {
  id: string;
  uid: string;
  /** Timestamp */
  timestamp: Date;
  /** What was the question/prompt */
  prompt: string;
  /** What the user answered */
  userAnswer: string;
  /** What was correct */
  correctAnswer: string;
  /** Content type */
  contentType: 'vocabulary' | 'grammar' | 'particle' | 'kana' | 'kanji' | 'sentence';
  /** Related content ID */
  contentId: string;
  /** Category */
  category: ContentCategory;
  /** How many times this item has been missed */
  missCount: number;
  /** Is this a leech (missed many times) */
  isLeech: boolean;
}

// Daily stats
export interface DailyStats {
  date: string; // YYYY-MM-DD
  uid: string;
  /** Minutes studied */
  studyMinutes: number;
  /** Reviews completed */
  reviewsCompleted: number;
  /** Lessons completed */
  lessonsCompleted: number;
  /** New items learned */
  newItemsLearned: number;
  /** Accuracy */
  accuracy: number;
  /** XP earned */
  xpEarned: number;
  /** Goal achieved */
  goalAchieved: boolean;
}
