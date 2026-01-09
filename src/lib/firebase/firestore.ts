/**
 * Firestore service for user data, progress, and SRS cards
 */

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  writeBatch,
  Timestamp,
  onSnapshot,
  DocumentData,
} from 'firebase/firestore';
import { firebaseDb } from './config';
import {
  UserProgress,
  LessonProgress,
  MistakeEntry,
  DailyStats,
  StudySession,
} from '@/types/user';
import { SRSCard, ReviewLog } from '@/types/srs';
import { JLPTLevel } from '@/types/content';

// ==================== USER PROGRESS ====================

export async function getUserProgress(uid: string): Promise<UserProgress | null> {
  if (!firebaseDb) return null;

  try {
    const progressRef = doc(firebaseDb, 'users', uid, 'data', 'progress');
    const snap = await getDoc(progressRef);

    if (snap.exists()) {
      return convertTimestamps(snap.data()) as UserProgress;
    }

    return null;
  } catch (error) {
    console.error('Error getting user progress:', error);
    return null;
  }
}

export async function updateUserProgress(
  uid: string,
  progress: Partial<UserProgress>
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const progressRef = doc(firebaseDb, 'users', uid, 'data', 'progress');
    await setDoc(progressRef, { ...progress, updatedAt: Timestamp.now() }, { merge: true });
  } catch (error) {
    console.error('Error updating user progress:', error);
    throw error;
  }
}

export async function initializeUserProgress(uid: string): Promise<UserProgress> {
  const initialProgress: UserProgress = {
    uid,
    currentLevel: 'N5',
    levelProgress: {
      N5: { level: 'N5', modulesCompleted: 0, totalModules: 0, progress: 0, vocabularyMastered: 0, kanjiMastered: 0, grammarMastered: 0 },
      N4: { level: 'N4', modulesCompleted: 0, totalModules: 0, progress: 0, vocabularyMastered: 0, kanjiMastered: 0, grammarMastered: 0 },
      N3: { level: 'N3', modulesCompleted: 0, totalModules: 0, progress: 0, vocabularyMastered: 0, kanjiMastered: 0, grammarMastered: 0 },
      N2: { level: 'N2', modulesCompleted: 0, totalModules: 0, progress: 0, vocabularyMastered: 0, kanjiMastered: 0, grammarMastered: 0 },
      N1: { level: 'N1', modulesCompleted: 0, totalModules: 0, progress: 0, vocabularyMastered: 0, kanjiMastered: 0, grammarMastered: 0 },
    },
    moduleProgress: {},
    lessonProgress: {},
    skillAccuracy: {
      kana: { correct: 0, total: 0, accuracy: 0 },
      vocabulary: { correct: 0, total: 0, accuracy: 0 },
      grammar: { correct: 0, total: 0, accuracy: 0 },
      particles: { correct: 0, total: 0, accuracy: 0 },
      verbs: { correct: 0, total: 0, accuracy: 0 },
      adjectives: { correct: 0, total: 0, accuracy: 0 },
      phrases: { correct: 0, total: 0, accuracy: 0 },
      kanji: { correct: 0, total: 0, accuracy: 0 },
      reading: { correct: 0, total: 0, accuracy: 0 },
      listening: { correct: 0, total: 0, accuracy: 0 },
    },
    updatedAt: new Date(),
  };

  await updateUserProgress(uid, initialProgress);
  return initialProgress;
}

// ==================== SRS CARDS ====================

export async function getSRSCards(uid: string): Promise<SRSCard[]> {
  if (!firebaseDb) return [];

  try {
    const cardsRef = collection(firebaseDb, 'users', uid, 'cards');
    const snap = await getDocs(cardsRef);

    return snap.docs.map((doc) => convertTimestamps(doc.data()) as SRSCard);
  } catch (error) {
    console.error('Error getting SRS cards:', error);
    return [];
  }
}

export async function getDueCards(uid: string, limitCount = 50): Promise<SRSCard[]> {
  if (!firebaseDb) return [];

  try {
    const cardsRef = collection(firebaseDb, 'users', uid, 'cards');
    const now = Timestamp.now();
    const q = query(
      cardsRef,
      where('due', '<=', now),
      orderBy('due', 'asc'),
      limit(limitCount)
    );

    const snap = await getDocs(q);
    return snap.docs.map((doc) => convertTimestamps(doc.data()) as SRSCard);
  } catch (error) {
    console.error('Error getting due cards:', error);
    return [];
  }
}

export async function getNewCards(uid: string, limitCount = 20): Promise<SRSCard[]> {
  if (!firebaseDb) return [];

  try {
    const cardsRef = collection(firebaseDb, 'users', uid, 'cards');
    const q = query(
      cardsRef,
      where('state', '==', 'new'),
      orderBy('createdAt', 'asc'),
      limit(limitCount)
    );

    const snap = await getDocs(q);
    return snap.docs.map((doc) => convertTimestamps(doc.data()) as SRSCard);
  } catch (error) {
    console.error('Error getting new cards:', error);
    return [];
  }
}

export async function getLeechCards(uid: string): Promise<SRSCard[]> {
  if (!firebaseDb) return [];

  try {
    const cardsRef = collection(firebaseDb, 'users', uid, 'cards');
    const q = query(cardsRef, where('isLeech', '==', true));

    const snap = await getDocs(q);
    return snap.docs.map((doc) => convertTimestamps(doc.data()) as SRSCard);
  } catch (error) {
    console.error('Error getting leech cards:', error);
    return [];
  }
}

export async function createSRSCard(uid: string, card: SRSCard): Promise<void> {
  if (!firebaseDb) return;

  try {
    const cardRef = doc(firebaseDb, 'users', uid, 'cards', card.id);
    await setDoc(cardRef, {
      ...card,
      due: Timestamp.fromDate(card.due),
      createdAt: Timestamp.fromDate(card.createdAt),
      lastReview: card.lastReview ? Timestamp.fromDate(card.lastReview) : null,
    });
  } catch (error) {
    console.error('Error creating SRS card:', error);
    throw error;
  }
}

export async function updateSRSCard(
  uid: string,
  cardId: string,
  updates: Partial<SRSCard>
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const cardRef = doc(firebaseDb, 'users', uid, 'cards', cardId);

    // Convert dates to Timestamps
    const firestoreUpdates: DocumentData = { ...updates };
    if (updates.due) {
      firestoreUpdates.due = Timestamp.fromDate(updates.due);
    }
    if (updates.lastReview) {
      firestoreUpdates.lastReview = Timestamp.fromDate(updates.lastReview);
    }
    if (updates.createdAt) {
      firestoreUpdates.createdAt = Timestamp.fromDate(updates.createdAt);
    }

    await updateDoc(cardRef, firestoreUpdates);
  } catch (error) {
    console.error('Error updating SRS card:', error);
    throw error;
  }
}

export async function createMultipleSRSCards(
  uid: string,
  cards: SRSCard[]
): Promise<void> {
  if (!firebaseDb || cards.length === 0) return;

  try {
    const batch = writeBatch(firebaseDb);

    cards.forEach((card) => {
      const cardRef = doc(firebaseDb!, 'users', uid, 'cards', card.id);
      batch.set(cardRef, {
        ...card,
        due: Timestamp.fromDate(card.due),
        createdAt: Timestamp.fromDate(card.createdAt),
        lastReview: card.lastReview ? Timestamp.fromDate(card.lastReview) : null,
      });
    });

    await batch.commit();
  } catch (error) {
    console.error('Error creating multiple SRS cards:', error);
    throw error;
  }
}

// ==================== MISTAKES ====================

export async function logMistake(uid: string, mistake: MistakeEntry): Promise<void> {
  if (!firebaseDb) return;

  try {
    const mistakeRef = doc(firebaseDb, 'users', uid, 'mistakes', mistake.id);
    await setDoc(mistakeRef, {
      ...mistake,
      timestamp: Timestamp.fromDate(mistake.timestamp),
    });
  } catch (error) {
    console.error('Error logging mistake:', error);
    throw error;
  }
}

export async function getMistakes(uid: string, limitCount = 100): Promise<MistakeEntry[]> {
  if (!firebaseDb) return [];

  try {
    const mistakesRef = collection(firebaseDb, 'users', uid, 'mistakes');
    const q = query(mistakesRef, orderBy('timestamp', 'desc'), limit(limitCount));

    const snap = await getDocs(q);
    return snap.docs.map((doc) => convertTimestamps(doc.data()) as MistakeEntry);
  } catch (error) {
    console.error('Error getting mistakes:', error);
    return [];
  }
}

// ==================== DAILY STATS ====================

export async function getDailyStats(uid: string, date: string): Promise<DailyStats | null> {
  if (!firebaseDb) return null;

  try {
    const statsRef = doc(firebaseDb, 'users', uid, 'dailyStats', date);
    const snap = await getDoc(statsRef);

    if (snap.exists()) {
      return snap.data() as DailyStats;
    }

    return null;
  } catch (error) {
    console.error('Error getting daily stats:', error);
    return null;
  }
}

export async function updateDailyStats(
  uid: string,
  date: string,
  stats: Partial<DailyStats>
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const statsRef = doc(firebaseDb, 'users', uid, 'dailyStats', date);
    await setDoc(statsRef, { date, uid, ...stats }, { merge: true });
  } catch (error) {
    console.error('Error updating daily stats:', error);
    throw error;
  }
}

export async function getStatsRange(
  uid: string,
  startDate: string,
  endDate: string
): Promise<DailyStats[]> {
  if (!firebaseDb) return [];

  try {
    const statsRef = collection(firebaseDb, 'users', uid, 'dailyStats');
    const q = query(
      statsRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    );

    const snap = await getDocs(q);
    return snap.docs.map((doc) => doc.data() as DailyStats);
  } catch (error) {
    console.error('Error getting stats range:', error);
    return [];
  }
}

// ==================== STUDY SESSIONS ====================

export async function createStudySession(
  uid: string,
  session: StudySession
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const sessionRef = doc(firebaseDb, 'users', uid, 'sessions', session.id);
    await setDoc(sessionRef, {
      ...session,
      startedAt: Timestamp.fromDate(session.startedAt),
      endedAt: session.endedAt ? Timestamp.fromDate(session.endedAt) : null,
    });
  } catch (error) {
    console.error('Error creating study session:', error);
    throw error;
  }
}

export async function updateStudySession(
  uid: string,
  sessionId: string,
  updates: Partial<StudySession>
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const sessionRef = doc(firebaseDb, 'users', uid, 'sessions', sessionId);
    const firestoreUpdates: DocumentData = { ...updates };

    if (updates.startedAt) {
      firestoreUpdates.startedAt = Timestamp.fromDate(updates.startedAt);
    }
    if (updates.endedAt) {
      firestoreUpdates.endedAt = Timestamp.fromDate(updates.endedAt);
    }

    await updateDoc(sessionRef, firestoreUpdates);
  } catch (error) {
    console.error('Error updating study session:', error);
    throw error;
  }
}

// ==================== REAL-TIME SUBSCRIPTIONS ====================

export function subscribeToCards(
  uid: string,
  callback: (cards: SRSCard[]) => void
): () => void {
  if (!firebaseDb) {
    callback([]);
    return () => {};
  }

  const cardsRef = collection(firebaseDb, 'users', uid, 'cards');

  return onSnapshot(cardsRef, (snapshot) => {
    const cards = snapshot.docs.map((doc) => convertTimestamps(doc.data()) as SRSCard);
    callback(cards);
  });
}

export function subscribeToDailyStats(
  uid: string,
  date: string,
  callback: (stats: DailyStats | null) => void
): () => void {
  if (!firebaseDb) {
    callback(null);
    return () => {};
  }

  const statsRef = doc(firebaseDb, 'users', uid, 'dailyStats', date);

  return onSnapshot(statsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.data() as DailyStats);
    } else {
      callback(null);
    }
  });
}

// ==================== HELPERS ====================

function convertTimestamps(data: DocumentData): DocumentData {
  const converted: DocumentData = {};

  for (const [key, value] of Object.entries(data)) {
    if (value instanceof Timestamp) {
      converted[key] = value.toDate();
    } else if (Array.isArray(value)) {
      converted[key] = value.map((item) =>
        item instanceof Timestamp ? item.toDate() : item
      );
    } else if (value && typeof value === 'object' && !(value instanceof Date)) {
      converted[key] = convertTimestamps(value);
    } else {
      converted[key] = value;
    }
  }

  return converted;
}
