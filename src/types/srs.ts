/**
 * FSRS (Free Spaced Repetition Scheduler) types
 * Based on the FSRS algorithm by Jarrett Ye
 */

// Card state
export type CardState = 'new' | 'learning' | 'review' | 'relearning';

// WaniKani-style SRS stages for visualization
export type SRSStage =
  | 'Apprentice 1'
  | 'Apprentice 2'
  | 'Apprentice 3'
  | 'Apprentice 4'
  | 'Guru 1'
  | 'Guru 2'
  | 'Master'
  | 'Enlightened'
  | 'Burned';

// Stage thresholds in days (based on stability)
export const SRS_STAGE_THRESHOLDS: Record<SRSStage, { minDays: number; maxDays: number }> = {
  'Apprentice 1': { minDays: 0, maxDays: 0.5 },     // 4 hours
  'Apprentice 2': { minDays: 0.5, maxDays: 1 },     // 8 hours - 1 day
  'Apprentice 3': { minDays: 1, maxDays: 2 },       // 1-2 days
  'Apprentice 4': { minDays: 2, maxDays: 7 },       // 2-7 days
  'Guru 1': { minDays: 7, maxDays: 14 },            // 1-2 weeks
  'Guru 2': { minDays: 14, maxDays: 30 },           // 2-4 weeks
  'Master': { minDays: 30, maxDays: 120 },          // 1-4 months
  'Enlightened': { minDays: 120, maxDays: 365 },    // 4-12 months
  'Burned': { minDays: 365, maxDays: Infinity },    // 1+ year
};

// Review rating
export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy

// FSRS parameters (can be personalized per user)
export interface FSRSParameters {
  /** Request retention (target recall rate) */
  requestRetention: number;
  /** Maximum interval in days */
  maximumInterval: number;
  /** Initial stability for each rating */
  w: number[]; // 19 parameters
}

// Default FSRS parameters
export const DEFAULT_FSRS_PARAMETERS: FSRSParameters = {
  requestRetention: 0.9,
  maximumInterval: 36500, // 100 years
  w: [
    0.4, 0.6, 2.4, 5.8,   // Initial stability for ratings 1-4
    4.93, 0.94, 0.86, 0.01, // Difficulty parameters
    1.49, 0.14, 0.94,       // Stability parameters
    2.18, 0.05, 0.34, 1.26, // More stability params
    0.29, 2.61,             // Grade modifiers
    0.0, 0.0                // Reserved
  ]
};

// Review log entry
export interface ReviewLog {
  /** Rating given */
  rating: Rating;
  /** State before review */
  state: CardState;
  /** Due date at time of review */
  due: Date;
  /** Stability at time of review */
  stability: number;
  /** Difficulty at time of review */
  difficulty: number;
  /** Elapsed days since last review */
  elapsedDays: number;
  /** Last elapsed days */
  lastElapsedDays: number;
  /** Scheduled days until next review */
  scheduledDays: number;
  /** Timestamp of review */
  review: Date;
}

// SRS Card
export interface SRSCard {
  /** Unique card ID */
  id: string;
  /** User ID */
  uid: string;
  /** Content ID (vocabulary, grammar point, etc.) */
  contentId: string;
  /** Content type */
  contentType: 'vocabulary' | 'grammar' | 'particle' | 'kana' | 'kanji' | 'sentence';
  /** Card type (e.g., recognition vs recall) */
  cardType: 'recognition' | 'recall' | 'production' | 'listening';
  /** Current state */
  state: CardState;
  /** Due date/time */
  due: Date;
  /** Stability (memory strength) */
  stability: number;
  /** Difficulty (0-10 scale) */
  difficulty: number;
  /** Number of elapsed days since last review */
  elapsedDays: number;
  /** Scheduled days until next review */
  scheduledDays: number;
  /** Number of times reviewed */
  reps: number;
  /** Number of times lapsed (forgotten) */
  lapses: number;
  /** Last review timestamp */
  lastReview?: Date;
  /** Created timestamp */
  createdAt: Date;
  /** Is this a leech (many lapses) */
  isLeech: boolean;
  /** Leech threshold reached at this lapse count */
  leechThreshold: number;
  /** Review history */
  reviewLogs: ReviewLog[];
}

// Scheduling result for a card
export interface SchedulingResult {
  /** Card after rating "Again" (1) */
  again: ScheduledCard;
  /** Card after rating "Hard" (2) */
  hard: ScheduledCard;
  /** Card after rating "Good" (3) */
  good: ScheduledCard;
  /** Card after rating "Easy" (4) */
  easy: ScheduledCard;
}

// Scheduled card state
export interface ScheduledCard {
  card: SRSCard;
  reviewLog: ReviewLog;
}

// Review session
export interface ReviewSession {
  id: string;
  uid: string;
  /** Cards to review */
  cards: SRSCard[];
  /** Current card index */
  currentIndex: number;
  /** Cards reviewed so far */
  reviewed: number;
  /** Correct (Good/Easy) count */
  correct: number;
  /** Session started */
  startedAt: Date;
  /** Session ended */
  endedAt?: Date;
  /** Session type */
  type: 'due' | 'new' | 'leech' | 'custom';
}

// Due cards summary
export interface DueCardsSummary {
  /** New cards available today */
  newCards: number;
  /** Cards due for review */
  dueCards: number;
  /** Learning cards (in learning phase) */
  learningCards: number;
  /** Total cards in collection */
  totalCards: number;
  /** Leech cards needing attention */
  leechCards: number;
}

// Card creation options
export interface CreateCardOptions {
  contentId: string;
  contentType: SRSCard['contentType'];
  cardType: SRSCard['cardType'];
  uid: string;
}
