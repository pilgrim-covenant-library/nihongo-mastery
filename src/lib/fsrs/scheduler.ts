/**
 * FSRS (Free Spaced Repetition Scheduler) Implementation
 * Based on the algorithm by Jarrett Ye
 *
 * Key concepts:
 * - Stability (S): Expected retention time in days
 * - Difficulty (D): Item difficulty on 0-10 scale
 * - Retrievability (R): Probability of recall = e^(-t/S)
 */

import {
  SRSCard,
  CardState,
  Rating,
  FSRSParameters,
  DEFAULT_FSRS_PARAMETERS,
  SchedulingResult,
  ScheduledCard,
  ReviewLog,
  CreateCardOptions,
} from '@/types/srs';
import { v4 as uuidv4 } from 'uuid';

// FSRS weight indices
const W = {
  INITIAL_STABILITY_AGAIN: 0,
  INITIAL_STABILITY_HARD: 1,
  INITIAL_STABILITY_GOOD: 2,
  INITIAL_STABILITY_EASY: 3,
  INITIAL_DIFFICULTY: 4,
  DIFFICULTY_DECAY: 5,
  DIFFICULTY_GRADIENT: 6,
  STABILITY_DECAY: 7,
  STABILITY_FACTOR: 8,
  STABILITY_EXPONENT: 9,
  STABILITY_DIFFICULTY_WEIGHT: 10,
  STABILITY_INTERVAL_WEIGHT: 11,
  STABILITY_RETRIEVABILITY_WEIGHT: 12,
  STABILITY_HARD_PENALTY: 13,
  STABILITY_EASY_BONUS: 14,
  LAPSE_INITIAL_FACTOR: 15,
  LAPSE_STABILITY_DECAY: 16,
};

export class FSRSScheduler {
  private params: FSRSParameters;

  constructor(params: FSRSParameters = DEFAULT_FSRS_PARAMETERS) {
    this.params = params;
  }

  /**
   * Create a new SRS card
   */
  createCard(options: CreateCardOptions): SRSCard {
    const now = new Date();
    return {
      id: uuidv4(),
      uid: options.uid,
      contentId: options.contentId,
      contentType: options.contentType,
      cardType: options.cardType,
      state: 'new',
      due: now,
      stability: 0,
      difficulty: 0,
      elapsedDays: 0,
      scheduledDays: 0,
      reps: 0,
      lapses: 0,
      createdAt: now,
      isLeech: false,
      leechThreshold: 8,
      reviewLogs: [],
    };
  }

  /**
   * Calculate scheduling options for all ratings
   */
  schedule(card: SRSCard, now: Date = new Date()): SchedulingResult {
    // Calculate elapsed days since last review
    const elapsedDays = card.lastReview
      ? (now.getTime() - card.lastReview.getTime()) / (1000 * 60 * 60 * 24)
      : 0;

    const updatedCard: SRSCard = {
      ...card,
      elapsedDays,
    };

    // Schedule based on current state
    if (card.state === 'new') {
      return this.scheduleNewCard(updatedCard, now);
    } else if (card.state === 'learning' || card.state === 'relearning') {
      return this.scheduleLearningCard(updatedCard, now);
    } else {
      return this.scheduleReviewCard(updatedCard, now);
    }
  }

  /**
   * Apply a rating to a card and return the updated card
   */
  applyRating(card: SRSCard, rating: Rating, now: Date = new Date()): ScheduledCard {
    const schedule = this.schedule(card, now);

    switch (rating) {
      case 1:
        return schedule.again;
      case 2:
        return schedule.hard;
      case 3:
        return schedule.good;
      case 4:
        return schedule.easy;
    }
  }

  /**
   * Schedule a new card (first time seeing)
   */
  private scheduleNewCard(card: SRSCard, now: Date): SchedulingResult {
    const w = this.params.w;

    // Initial difficulty from Good rating
    const initialDifficulty = this.clampDifficulty(w[W.INITIAL_DIFFICULTY]);

    // Create cards for each rating
    const createScheduled = (
      rating: Rating,
      stabilityIndex: number,
      state: CardState,
      intervalMinutes: number
    ): ScheduledCard => {
      const stability = w[stabilityIndex];
      const interval = this.calculateInterval(stability, intervalMinutes);
      const due = new Date(now.getTime() + interval * 60 * 1000);

      const updatedCard: SRSCard = {
        ...card,
        state,
        stability,
        difficulty: this.adjustDifficultyByRating(initialDifficulty, rating),
        due,
        scheduledDays: interval / (60 * 24),
        reps: card.reps + 1,
        lapses: rating === 1 ? card.lapses + 1 : card.lapses,
        lastReview: now,
        isLeech: rating === 1 && card.lapses + 1 >= card.leechThreshold,
      };

      const reviewLog: ReviewLog = {
        rating,
        state: card.state,
        due: card.due,
        stability: card.stability,
        difficulty: card.difficulty,
        elapsedDays: card.elapsedDays,
        lastElapsedDays: card.elapsedDays,
        scheduledDays: updatedCard.scheduledDays,
        review: now,
      };

      return { card: updatedCard, reviewLog };
    };

    return {
      again: createScheduled(1, W.INITIAL_STABILITY_AGAIN, 'learning', 1), // 1 minute
      hard: createScheduled(2, W.INITIAL_STABILITY_HARD, 'learning', 5), // 5 minutes
      good: createScheduled(3, W.INITIAL_STABILITY_GOOD, 'learning', 10), // 10 minutes
      easy: createScheduled(4, W.INITIAL_STABILITY_EASY, 'review', 60 * 24), // 1 day
    };
  }

  /**
   * Schedule a learning/relearning card
   */
  private scheduleLearningCard(card: SRSCard, now: Date): SchedulingResult {
    const w = this.params.w;

    const createScheduled = (
      rating: Rating,
      intervalMinutes: number,
      newState: CardState
    ): ScheduledCard => {
      let stability = card.stability;
      let difficulty = card.difficulty;

      if (rating === 1) {
        // Again - reset to short interval
        stability = w[W.INITIAL_STABILITY_AGAIN];
      } else if (rating === 2) {
        // Hard - slight increase
        stability = card.stability * 1.2;
      } else if (rating === 3) {
        // Good - ready for review
        stability = this.calculateNewStability(card, 3);
      } else {
        // Easy - bonus stability
        stability = this.calculateNewStability(card, 4) * w[W.STABILITY_EASY_BONUS];
      }

      difficulty = this.adjustDifficultyByRating(difficulty, rating);

      const interval = this.calculateInterval(stability, intervalMinutes);
      const due = new Date(now.getTime() + interval * 60 * 1000);

      const updatedCard: SRSCard = {
        ...card,
        state: newState,
        stability,
        difficulty,
        due,
        scheduledDays: interval / (60 * 24),
        reps: card.reps + 1,
        lapses: rating === 1 ? card.lapses + 1 : card.lapses,
        lastReview: now,
        isLeech: rating === 1 && card.lapses + 1 >= card.leechThreshold,
      };

      const reviewLog: ReviewLog = {
        rating,
        state: card.state,
        due: card.due,
        stability: card.stability,
        difficulty: card.difficulty,
        elapsedDays: card.elapsedDays,
        lastElapsedDays: card.elapsedDays,
        scheduledDays: updatedCard.scheduledDays,
        review: now,
      };

      return { card: updatedCard, reviewLog };
    };

    return {
      again: createScheduled(1, 1, 'learning'), // 1 minute
      hard: createScheduled(2, 5, 'learning'), // 5 minutes
      good: createScheduled(3, 60 * 24, 'review'), // 1 day
      easy: createScheduled(4, 60 * 24 * 4, 'review'), // 4 days
    };
  }

  /**
   * Schedule a review card
   */
  private scheduleReviewCard(card: SRSCard, now: Date): SchedulingResult {
    const w = this.params.w;
    const retrievability = this.calculateRetrievability(card);

    const createScheduled = (rating: Rating): ScheduledCard => {
      let stability: number;
      let difficulty = card.difficulty;
      let state: CardState = 'review';
      let lapses = card.lapses;

      if (rating === 1) {
        // Lapsed - go to relearning
        state = 'relearning';
        lapses = card.lapses + 1;
        stability = this.calculateLapseStability(card);
      } else {
        // Calculate new stability based on rating
        stability = this.calculateNewStability(card, rating, retrievability);

        if (rating === 2) {
          // Hard penalty
          stability *= w[W.STABILITY_HARD_PENALTY];
        } else if (rating === 4) {
          // Easy bonus
          stability *= w[W.STABILITY_EASY_BONUS];
        }
      }

      difficulty = this.adjustDifficultyByRating(difficulty, rating);

      // Calculate interval from stability
      const intervalDays = state === 'relearning'
        ? 0 // Relearning cards get short interval
        : this.stabilityToInterval(stability);

      const intervalMinutes = state === 'relearning'
        ? 10 // 10 minutes for relearning
        : intervalDays * 60 * 24;

      const due = new Date(now.getTime() + intervalMinutes * 60 * 1000);

      const updatedCard: SRSCard = {
        ...card,
        state,
        stability,
        difficulty,
        due,
        scheduledDays: intervalMinutes / (60 * 24),
        reps: card.reps + 1,
        lapses,
        lastReview: now,
        isLeech: rating === 1 && lapses >= card.leechThreshold,
      };

      const reviewLog: ReviewLog = {
        rating,
        state: card.state,
        due: card.due,
        stability: card.stability,
        difficulty: card.difficulty,
        elapsedDays: card.elapsedDays,
        lastElapsedDays: card.elapsedDays,
        scheduledDays: updatedCard.scheduledDays,
        review: now,
      };

      return { card: updatedCard, reviewLog };
    };

    return {
      again: createScheduled(1),
      hard: createScheduled(2),
      good: createScheduled(3),
      easy: createScheduled(4),
    };
  }

  /**
   * Calculate new stability after successful review
   */
  private calculateNewStability(
    card: SRSCard,
    rating: Rating,
    retrievability?: number
  ): number {
    const w = this.params.w;
    const r = retrievability ?? this.calculateRetrievability(card);
    const d = card.difficulty;
    const s = card.stability;

    // FSRS formula for stability increase
    const stabilityFactor =
      Math.exp(w[W.STABILITY_FACTOR]) *
      (11 - d) *
      Math.pow(s, -w[W.STABILITY_EXPONENT]) *
      (Math.exp(w[W.STABILITY_DIFFICULTY_WEIGHT] * (1 - r)) - 1);

    let newStability = s * (1 + stabilityFactor);

    // Clamp to maximum interval
    const maxStability = this.intervalToStability(this.params.maximumInterval);
    newStability = Math.min(newStability, maxStability);

    return Math.max(0.1, newStability);
  }

  /**
   * Calculate stability after a lapse (forgot)
   */
  private calculateLapseStability(card: SRSCard): number {
    const w = this.params.w;
    const s = card.stability;
    const d = card.difficulty;

    // Stability after lapse is reduced
    const newStability =
      s * w[W.LAPSE_INITIAL_FACTOR] * Math.pow(d, -w[W.LAPSE_STABILITY_DECAY]);

    return Math.max(0.1, newStability);
  }

  /**
   * Calculate current retrievability (probability of recall)
   */
  private calculateRetrievability(card: SRSCard): number {
    if (card.stability <= 0) return 0;

    // R = e^(-t/S) where t = elapsed days, S = stability
    const t = card.elapsedDays;
    const s = card.stability;

    return Math.exp(-t / s);
  }

  /**
   * Convert stability to interval using desired retention
   */
  private stabilityToInterval(stability: number): number {
    // Solve R = e^(-t/S) for t where R = requestRetention
    // t = -S * ln(R)
    const R = this.params.requestRetention;
    const interval = -stability * Math.log(R);

    return Math.min(
      Math.max(1, Math.round(interval)),
      this.params.maximumInterval
    );
  }

  /**
   * Convert interval to stability
   */
  private intervalToStability(intervalDays: number): number {
    const R = this.params.requestRetention;
    return -intervalDays / Math.log(R);
  }

  /**
   * Calculate interval from stability with minimum
   */
  private calculateInterval(stability: number, minimumMinutes: number): number {
    const intervalDays = this.stabilityToInterval(stability);
    const intervalMinutes = intervalDays * 60 * 24;
    return Math.max(intervalMinutes, minimumMinutes);
  }

  /**
   * Adjust difficulty based on rating
   */
  private adjustDifficultyByRating(currentDifficulty: number, rating: Rating): number {
    const w = this.params.w;

    // Difficulty adjustment based on rating
    // Rating 1 (Again) increases difficulty, Rating 4 (Easy) decreases
    const adjustment = w[W.DIFFICULTY_GRADIENT] * (rating - 3);
    const decay = w[W.DIFFICULTY_DECAY];

    // Mean reversion formula
    const newDifficulty =
      currentDifficulty - decay * (currentDifficulty - w[W.INITIAL_DIFFICULTY]) + adjustment;

    return this.clampDifficulty(newDifficulty);
  }

  /**
   * Clamp difficulty to valid range
   */
  private clampDifficulty(difficulty: number): number {
    return Math.min(10, Math.max(1, difficulty));
  }

  /**
   * Get cards due for review
   */
  getDueCards(cards: SRSCard[], now: Date = new Date()): SRSCard[] {
    return cards
      .filter((card) => card.due <= now)
      .sort((a, b) => a.due.getTime() - b.due.getTime());
  }

  /**
   * Get new cards (never reviewed)
   */
  getNewCards(cards: SRSCard[]): SRSCard[] {
    return cards.filter((card) => card.state === 'new');
  }

  /**
   * Get leech cards (many lapses)
   */
  getLeechCards(cards: SRSCard[]): SRSCard[] {
    return cards.filter((card) => card.isLeech);
  }

  /**
   * Get cards due summary
   */
  getDueSummary(cards: SRSCard[], now: Date = new Date()): {
    newCards: number;
    dueCards: number;
    learningCards: number;
    totalCards: number;
    leechCards: number;
  } {
    let newCards = 0;
    let dueCards = 0;
    let learningCards = 0;
    let leechCards = 0;

    for (const card of cards) {
      if (card.state === 'new') {
        newCards++;
      } else if (card.state === 'learning' || card.state === 'relearning') {
        if (card.due <= now) {
          learningCards++;
        }
      } else if (card.due <= now) {
        dueCards++;
      }

      if (card.isLeech) {
        leechCards++;
      }
    }

    return {
      newCards,
      dueCards,
      learningCards,
      totalCards: cards.length,
      leechCards,
    };
  }
}

// Export singleton instance
export const fsrs = new FSRSScheduler();
