/**
 * Daily Quest System
 *
 * Generates daily challenges to encourage consistent study habits.
 * Quests reset at midnight local time.
 */

import { DailyQuest, UserStats } from '@/types/gamification';

// Quest templates with difficulty scaling
const QUEST_TEMPLATES: Omit<DailyQuest, 'id' | 'current' | 'completed' | 'expiresAt'>[] = [
  // Review quests
  {
    title: 'Quick Study',
    description: 'Complete 10 reviews',
    icon: '🔄',
    target: 10,
    xpReward: 20,
    type: 'reviews',
  },
  {
    title: 'Study Session',
    description: 'Complete 25 reviews',
    icon: '📚',
    target: 25,
    xpReward: 40,
    type: 'reviews',
  },
  {
    title: 'Intensive Study',
    description: 'Complete 50 reviews',
    icon: '💪',
    target: 50,
    xpReward: 75,
    type: 'reviews',
  },

  // Accuracy quests
  {
    title: 'Sharp Mind',
    description: 'Achieve 80% accuracy in reviews',
    icon: '🎯',
    target: 80,
    xpReward: 30,
    type: 'accuracy',
  },
  {
    title: 'Precision Master',
    description: 'Achieve 95% accuracy in reviews',
    icon: '💎',
    target: 95,
    xpReward: 60,
    type: 'accuracy',
  },

  // Lesson quests
  {
    title: 'New Knowledge',
    description: 'Complete 1 lesson',
    icon: '📖',
    target: 1,
    xpReward: 35,
    type: 'lessons',
  },
  {
    title: 'Knowledge Seeker',
    description: 'Complete 3 lessons',
    icon: '🎓',
    target: 3,
    xpReward: 80,
    type: 'lessons',
  },

  // Streak quests
  {
    title: 'Keep It Going',
    description: 'Maintain your streak today',
    icon: '🔥',
    target: 1,
    xpReward: 25,
    type: 'streak',
  },

  // Time quests
  {
    title: 'Time Investment',
    description: 'Study for 15 minutes',
    icon: '⏱️',
    target: 15,
    xpReward: 30,
    type: 'time',
  },
  {
    title: 'Dedicated Learner',
    description: 'Study for 30 minutes',
    icon: '⏰',
    target: 30,
    xpReward: 50,
    type: 'time',
  },
];

/**
 * Generate daily quests based on user level and history
 * Uses a seeded random for consistency within the day
 */
export function generateDailyQuests(
  userStats: UserStats,
  date: Date = new Date()
): DailyQuest[] {
  // Create a seed based on the date for consistent daily quests
  const dateString = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  const seed = hashString(dateString + userStats.level);

  // Select 3-4 quests based on user level
  const questCount = Math.min(4, 3 + Math.floor(userStats.level / 10));

  // Filter templates by difficulty appropriate for user level
  const availableTemplates = QUEST_TEMPLATES.filter((t) => {
    // Beginners get easier quests
    if (userStats.level < 5) {
      if (t.type === 'reviews' && t.target > 25) return false;
      if (t.type === 'accuracy' && t.target > 80) return false;
      if (t.type === 'lessons' && t.target > 1) return false;
    }
    return true;
  });

  // Seeded shuffle
  const shuffled = seededShuffle(availableTemplates, seed);

  // Ensure variety - at least one review quest, and mix of types
  const selectedTemplates: typeof QUEST_TEMPLATES = [];
  const usedTypes = new Set<string>();

  // First, ensure we have a review quest
  const reviewQuest = shuffled.find((t) => t.type === 'reviews');
  if (reviewQuest) {
    selectedTemplates.push(reviewQuest);
    usedTypes.add('reviews');
  }

  // Then fill with diverse quest types
  for (const template of shuffled) {
    if (selectedTemplates.length >= questCount) break;
    if (selectedTemplates.includes(template)) continue;

    // Prefer variety
    if (!usedTypes.has(template.type) || selectedTemplates.length < questCount - 1) {
      selectedTemplates.push(template);
      usedTypes.add(template.type);
    }
  }

  // Calculate expiration (end of current day)
  const expiresAt = new Date(date);
  expiresAt.setHours(23, 59, 59, 999);

  // Convert to DailyQuest objects
  return selectedTemplates.map((template, index) => ({
    ...template,
    id: `quest-${dateString}-${index}`,
    current: 0,
    completed: false,
    expiresAt,
  }));
}

/**
 * Update quest progress based on an action
 */
export function updateQuestProgress(
  quests: DailyQuest[],
  action: {
    type: DailyQuest['type'];
    value: number;
  }
): { updatedQuests: DailyQuest[]; completedQuests: DailyQuest[] } {
  const completedQuests: DailyQuest[] = [];

  const updatedQuests = quests.map((quest) => {
    if (quest.completed || quest.type !== action.type) {
      return quest;
    }

    // For accuracy, we need to track it differently
    let newCurrent = quest.current;

    if (quest.type === 'accuracy') {
      // Accuracy is a percentage, set directly
      newCurrent = action.value;
    } else {
      // For other types, add to current
      newCurrent = quest.current + action.value;
    }

    const completed = newCurrent >= quest.target;

    if (completed && !quest.completed) {
      completedQuests.push({ ...quest, current: newCurrent, completed: true });
    }

    return {
      ...quest,
      current: newCurrent,
      completed,
    };
  });

  return { updatedQuests, completedQuests };
}

/**
 * Check if quests have expired
 */
export function areQuestsExpired(quests: DailyQuest[]): boolean {
  if (quests.length === 0) return true;
  return new Date() > quests[0].expiresAt;
}

/**
 * Calculate total XP from completed quests
 */
export function calculateQuestXP(quests: DailyQuest[]): number {
  return quests
    .filter((q) => q.completed)
    .reduce((sum, q) => sum + q.xpReward, 0);
}

/**
 * Get quest progress as percentage
 */
export function getQuestProgress(quest: DailyQuest): number {
  if (quest.completed) return 100;
  return Math.min(100, Math.round((quest.current / quest.target) * 100));
}

// Helper functions

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = Math.sin(s) * 10000;
    return s - Math.floor(s);
  };
}

function seededShuffle<T>(array: T[], seed: number): T[] {
  const random = seededRandom(seed);
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
