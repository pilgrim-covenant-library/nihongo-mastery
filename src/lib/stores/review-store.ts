/**
 * Review Store - Manages SRS review sessions and card state
 */

import { create } from 'zustand';
import { SRSCard, Rating, ReviewSession, DueCardsSummary } from '@/types/srs';
import { fsrs } from '@/lib/fsrs';
import {
  getDueCards,
  getNewCards,
  getLeechCards,
  updateSRSCard,
  getSRSCards,
} from '@/lib/firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

interface ReviewState {
  // Card collections
  allCards: SRSCard[];
  dueCards: SRSCard[];
  newCards: SRSCard[];
  leechCards: SRSCard[];

  // Current session
  session: ReviewSession | null;
  currentCard: SRSCard | null;
  showAnswer: boolean;

  // Loading states
  isLoading: boolean;
  isSyncing: boolean;
  error: string | null;

  // Summary
  dueSummary: DueCardsSummary;

  // Actions
  loadCards: (uid: string) => Promise<void>;
  startReviewSession: (uid: string, type: ReviewSession['type'], limit?: number) => Promise<void>;
  revealAnswer: () => void;
  rateCard: (uid: string, rating: Rating) => Promise<void>;
  skipCard: () => void;
  endSession: () => ReviewSession | null;
  getNextCard: () => SRSCard | null;
  refreshDueSummary: () => void;
  clearError: () => void;
}

const EMPTY_SUMMARY: DueCardsSummary = {
  newCards: 0,
  dueCards: 0,
  learningCards: 0,
  totalCards: 0,
  leechCards: 0,
};

export const useReviewStore = create<ReviewState>()((set, get) => ({
  // Initial state
  allCards: [],
  dueCards: [],
  newCards: [],
  leechCards: [],
  session: null,
  currentCard: null,
  showAnswer: false,
  isLoading: false,
  isSyncing: false,
  error: null,
  dueSummary: EMPTY_SUMMARY,

  // Load all cards for user
  loadCards: async (uid: string) => {
    set({ isLoading: true, error: null });

    try {
      const [allCards, dueCards, newCards, leechCards] = await Promise.all([
        getSRSCards(uid),
        getDueCards(uid),
        getNewCards(uid),
        getLeechCards(uid),
      ]);

      const summary = fsrs.getDueSummary(allCards);

      set({
        allCards,
        dueCards,
        newCards,
        leechCards,
        dueSummary: summary,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load cards',
        isLoading: false,
      });
    }
  },

  // Start a new review session
  startReviewSession: async (uid: string, type: ReviewSession['type'], limit = 20) => {
    const { dueCards, newCards, leechCards } = get();

    let sessionCards: SRSCard[] = [];

    switch (type) {
      case 'due':
        sessionCards = dueCards.slice(0, limit);
        break;
      case 'new':
        sessionCards = newCards.slice(0, limit);
        break;
      case 'leech':
        sessionCards = leechCards.slice(0, limit);
        break;
      case 'custom':
        // For custom, caller would set cards separately
        break;
    }

    if (sessionCards.length === 0) {
      set({ error: 'No cards available for review' });
      return;
    }

    const session: ReviewSession = {
      id: uuidv4(),
      uid,
      cards: sessionCards,
      currentIndex: 0,
      reviewed: 0,
      correct: 0,
      startedAt: new Date(),
      type,
    };

    set({
      session,
      currentCard: sessionCards[0],
      showAnswer: false,
      error: null,
    });
  },

  // Show the answer side of the card
  revealAnswer: () => {
    set({ showAnswer: true });
  },

  // Rate the current card and move to next
  rateCard: async (uid: string, rating: Rating) => {
    const { session, currentCard, allCards } = get();
    if (!session || !currentCard) return;

    set({ isSyncing: true });

    try {
      // Apply rating using FSRS
      const result = fsrs.applyRating(currentCard, rating);
      const updatedCard = result.card;

      // Save to Firestore
      await updateSRSCard(uid, updatedCard.id, updatedCard);

      // Update local state
      const updatedAllCards = allCards.map((c) =>
        c.id === updatedCard.id ? updatedCard : c
      );

      // Move to next card
      const nextIndex = session.currentIndex + 1;
      const isCorrect = rating >= 3;
      const hasMoreCards = nextIndex < session.cards.length;

      const updatedSession: ReviewSession = {
        ...session,
        currentIndex: nextIndex,
        reviewed: session.reviewed + 1,
        correct: session.correct + (isCorrect ? 1 : 0),
        endedAt: hasMoreCards ? undefined : new Date(),
      };

      // Update cards in session with the reviewed card
      updatedSession.cards = session.cards.map((c) =>
        c.id === updatedCard.id ? updatedCard : c
      );

      set({
        session: updatedSession,
        currentCard: hasMoreCards ? session.cards[nextIndex] : null,
        showAnswer: false,
        allCards: updatedAllCards,
        isSyncing: false,
      });

      // Refresh summary
      get().refreshDueSummary();
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to save review',
        isSyncing: false,
      });
    }
  },

  // Skip current card (move to end of queue)
  skipCard: () => {
    const { session } = get();
    if (!session || !session.cards.length) return;

    // Move current card to end
    const [current, ...rest] = session.cards.slice(session.currentIndex);
    const reorderedCards = [
      ...session.cards.slice(0, session.currentIndex),
      ...rest,
      current,
    ];

    const updatedSession: ReviewSession = {
      ...session,
      cards: reorderedCards,
    };

    set({
      session: updatedSession,
      currentCard: reorderedCards[session.currentIndex],
      showAnswer: false,
    });
  },

  // End the current session
  endSession: () => {
    const { session } = get();
    if (!session) return null;

    const finalSession: ReviewSession = {
      ...session,
      endedAt: new Date(),
    };

    set({
      session: null,
      currentCard: null,
      showAnswer: false,
    });

    return finalSession;
  },

  // Get the next card in session
  getNextCard: () => {
    const { session } = get();
    if (!session) return null;

    if (session.currentIndex < session.cards.length) {
      return session.cards[session.currentIndex];
    }

    return null;
  },

  // Refresh the due summary
  refreshDueSummary: () => {
    const { allCards } = get();
    const summary = fsrs.getDueSummary(allCards);
    set({ dueSummary: summary });
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  },
}));

// Selector hooks
export const useDueSummary = () => useReviewStore((state) => state.dueSummary);
export const useCurrentSession = () => useReviewStore((state) => state.session);
export const useCurrentCard = () => useReviewStore((state) => state.currentCard);
