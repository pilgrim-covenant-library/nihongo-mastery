/**
 * N5 Survival Phrases - Essential phrases for daily situations
 */

import { JapaneseSentence, Lesson, LessonSection } from '@/types/content';

// Greetings and basic expressions
export const greetingPhrases: JapaneseSentence[] = [
  {
    id: 'phrase-ohayou',
    chunks: [
      { jp: 'おはよう', romaji: 'ohayou', gloss: 'good morning', pos: 'other' },
      { jp: 'ございます', romaji: 'gozaimasu', gloss: '(polite)', pos: 'aux' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Good morning (polite)',
    fullRomaji: 'ohayou gozaimasu.',
    register: 'polite',
    notes: 'Used until about 10-11am. おはよう alone is casual.',
  },
  {
    id: 'phrase-konnichiwa',
    chunks: [
      { jp: 'こんにちは', romaji: 'konnichiwa', gloss: 'good day', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Good afternoon / Hello',
    fullRomaji: 'konnichiwa.',
    register: 'polite',
    notes: 'Used from late morning until evening',
  },
  {
    id: 'phrase-konbanwa',
    chunks: [
      { jp: 'こんばんは', romaji: 'konbanwa', gloss: 'good evening', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Good evening',
    fullRomaji: 'konbanwa.',
    register: 'polite',
  },
  {
    id: 'phrase-sayounara',
    chunks: [
      { jp: 'さようなら', romaji: 'sayounara', gloss: 'goodbye', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Goodbye',
    fullRomaji: 'sayounara.',
    register: 'polite',
    notes: 'Formal goodbye, implies you won\'t see them for a while',
  },
  {
    id: 'phrase-mata',
    chunks: [
      { jp: 'また', romaji: 'mata', gloss: 'again', pos: 'adverb' },
      { jp: 'ね', romaji: 'ne', gloss: '(softener)', pos: 'particle' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'See you later',
    fullRomaji: 'mata ne.',
    register: 'casual',
  },
];

// Polite expressions
export const politeExpressions: JapaneseSentence[] = [
  {
    id: 'phrase-arigatou',
    chunks: [
      { jp: 'ありがとう', romaji: 'arigatou', gloss: 'thank you', pos: 'other' },
      { jp: 'ございます', romaji: 'gozaimasu', gloss: '(polite)', pos: 'aux' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Thank you very much (polite)',
    fullRomaji: 'arigatou gozaimasu.',
    register: 'polite',
    notes: 'Most common polite thank you. ありがとう alone is casual.',
  },
  {
    id: 'phrase-sumimasen',
    chunks: [
      { jp: 'すみません', romaji: 'sumimasen', gloss: 'excuse me/sorry', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Excuse me / I\'m sorry',
    fullRomaji: 'sumimasen.',
    register: 'polite',
    notes: 'Used to get attention, apologize, or thank (for trouble caused)',
  },
  {
    id: 'phrase-gomen',
    chunks: [
      { jp: 'ごめんなさい', romaji: 'gomen nasai', gloss: 'sorry', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'I\'m sorry (apology)',
    fullRomaji: 'gomen nasai.',
    register: 'polite',
    notes: 'Used primarily for apologies, not getting attention',
  },
  {
    id: 'phrase-onegai',
    chunks: [
      { jp: 'おねがい', romaji: 'onegai', gloss: 'request', pos: 'noun' },
      { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please (when requesting)',
    fullRomaji: 'onegai shimasu.',
    register: 'polite',
    notes: 'Used when asking for something or requesting a favor',
  },
  {
    id: 'phrase-kudasai',
    chunks: [
      { jp: 'ください', romaji: 'kudasai', gloss: 'please give', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please (give me)',
    fullRomaji: 'kudasai.',
    register: 'polite',
    notes: 'Used after nouns: みずをください (Water, please)',
  },
];

// Restaurant phrases
export const restaurantPhrases: JapaneseSentence[] = [
  {
    id: 'phrase-menu',
    chunks: [
      { jp: 'メニュー', romaji: 'menyuu', gloss: 'menu', pos: 'noun' },
      { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Menu, please.',
    fullRomaji: 'menyuu wo kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-kore',
    chunks: [
      { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
      { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'This, please. / I\'ll have this.',
    fullRomaji: 'kore wo kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-mizu',
    chunks: [
      { jp: 'おみず', romaji: 'omizu', gloss: 'water (polite)', pos: 'noun' },
      { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Water, please.',
    fullRomaji: 'omizu wo kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-okaikei',
    chunks: [
      { jp: 'おかいけい', romaji: 'okaikei', gloss: 'check/bill', pos: 'noun' },
      { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
      { jp: 'おねがい', romaji: 'onegai', gloss: 'request', pos: 'noun' },
      { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Check, please.',
    fullRomaji: 'okaikei wo onegai shimasu.',
    register: 'polite',
  },
  {
    id: 'phrase-itadakimasu',
    chunks: [
      { jp: 'いただきます', romaji: 'itadakimasu', gloss: 'I humbly receive', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Thank you for the food (before eating)',
    fullRomaji: 'itadakimasu.',
    register: 'polite',
    notes: 'Said before eating. Literally "I humbly receive."',
  },
  {
    id: 'phrase-gochisousama',
    chunks: [
      { jp: 'ごちそうさま', romaji: 'gochisousama', gloss: 'feast', pos: 'noun' },
      { jp: 'でした', romaji: 'deshita', gloss: 'was', pos: 'aux' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Thank you for the meal (after eating)',
    fullRomaji: 'gochisousama deshita.',
    register: 'polite',
    notes: 'Said after eating. Shows gratitude for the meal.',
  },
  {
    id: 'phrase-oishii',
    chunks: [
      { jp: 'おいしい', romaji: 'oishii', gloss: 'delicious', pos: 'adj' },
      { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'It\'s delicious!',
    fullRomaji: 'oishii desu.',
    register: 'polite',
  },
];

// Asking for help / clarification
export const helpPhrases: JapaneseSentence[] = [
  {
    id: 'phrase-wakarimasen',
    chunks: [
      { jp: 'わかりません', romaji: 'wakarimasen', gloss: "don't understand", pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: "I don't understand.",
    fullRomaji: 'wakarimasen.',
    register: 'polite',
  },
  {
    id: 'phrase-mouichido',
    chunks: [
      { jp: 'もう', romaji: 'mou', gloss: 'more/again', pos: 'adverb' },
      { jp: 'いちど', romaji: 'ichido', gloss: 'one time', pos: 'noun' },
      { jp: 'おねがい', romaji: 'onegai', gloss: 'request', pos: 'noun' },
      { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'One more time, please.',
    fullRomaji: 'mou ichido onegai shimasu.',
    register: 'polite',
  },
  {
    id: 'phrase-yukkuri',
    chunks: [
      { jp: 'ゆっくり', romaji: 'yukkuri', gloss: 'slowly', pos: 'adverb' },
      { jp: 'はなして', romaji: 'hanashite', gloss: 'speak', pos: 'verb' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please speak slowly.',
    fullRomaji: 'yukkuri hanashite kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-eigo',
    chunks: [
      { jp: 'えいご', romaji: 'eigo', gloss: 'English', pos: 'noun' },
      { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
      { jp: 'はなせます', romaji: 'hanasemasu', gloss: 'can speak', pos: 'verb' },
      { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Can you speak English?',
    fullRomaji: 'eigo wo hanasemasu ka.',
    register: 'polite',
  },
  {
    id: 'phrase-kore-nani',
    chunks: [
      { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
      { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
      { jp: 'なん', romaji: 'nan', gloss: 'what', pos: 'noun' },
      { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
      { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'What is this?',
    fullRomaji: 'kore wa nan desu ka.',
    register: 'polite',
  },
  {
    id: 'phrase-doko',
    chunks: [
      { jp: 'トイレ', romaji: 'toire', gloss: 'toilet', pos: 'noun' },
      { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
      { jp: 'どこ', romaji: 'doko', gloss: 'where', pos: 'noun' },
      { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
      { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Where is the toilet?',
    fullRomaji: 'toire wa doko desu ka.',
    register: 'polite',
  },
];

// Directions phrases
export const directionPhrases: JapaneseSentence[] = [
  {
    id: 'phrase-massugu',
    chunks: [
      { jp: 'まっすぐ', romaji: 'massugu', gloss: 'straight', pos: 'adverb' },
      { jp: 'いって', romaji: 'itte', gloss: 'go', pos: 'verb' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please go straight.',
    fullRomaji: 'massugu itte kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-migi',
    chunks: [
      { jp: 'みぎ', romaji: 'migi', gloss: 'right', pos: 'noun' },
      { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
      { jp: 'まがって', romaji: 'magatte', gloss: 'turn', pos: 'verb' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please turn right.',
    fullRomaji: 'migi ni magatte kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-hidari',
    chunks: [
      { jp: 'ひだり', romaji: 'hidari', gloss: 'left', pos: 'noun' },
      { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
      { jp: 'まがって', romaji: 'magatte', gloss: 'turn', pos: 'verb' },
      { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please turn left.',
    fullRomaji: 'hidari ni magatte kudasai.',
    register: 'polite',
  },
  {
    id: 'phrase-eki',
    chunks: [
      { jp: 'えき', romaji: 'eki', gloss: 'station', pos: 'noun' },
      { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
      { jp: 'どこ', romaji: 'doko', gloss: 'where', pos: 'noun' },
      { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
      { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Where is the station?',
    fullRomaji: 'eki wa doko desu ka.',
    register: 'polite',
  },
];

// Self-introduction phrases
export const introductionPhrases: JapaneseSentence[] = [
  {
    id: 'phrase-hajimemashite',
    chunks: [
      { jp: 'はじめまして', romaji: 'hajimemashite', gloss: 'first time meeting', pos: 'other' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Nice to meet you (first meeting)',
    fullRomaji: 'hajimemashite.',
    register: 'polite',
  },
  {
    id: 'phrase-watashi-wa',
    chunks: [
      { jp: 'わたし', romaji: 'watashi', gloss: 'I', pos: 'noun' },
      { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
      { jp: 'ジョナサン', romaji: 'jonasan', gloss: 'Jonathan', pos: 'noun' },
      { jp: 'です', romaji: 'desu', gloss: 'am', pos: 'aux' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'I am Jonathan.',
    fullRomaji: 'watashi wa jonasan desu.',
    register: 'polite',
  },
  {
    id: 'phrase-yoroshiku',
    chunks: [
      { jp: 'よろしく', romaji: 'yoroshiku', gloss: 'well/favorably', pos: 'adverb' },
      { jp: 'おねがい', romaji: 'onegai', gloss: 'request', pos: 'noun' },
      { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'Please treat me well / Nice to meet you',
    fullRomaji: 'yoroshiku onegai shimasu.',
    register: 'polite',
    notes: 'Said after introduction. Expresses hope for good relationship.',
  },
  {
    id: 'phrase-amerika',
    chunks: [
      { jp: 'アメリカ', romaji: 'amerika', gloss: 'America', pos: 'noun' },
      { jp: 'から', romaji: 'kara', gloss: 'from', pos: 'particle' },
      { jp: 'きました', romaji: 'kimashita', gloss: 'came', pos: 'verb' },
      { jp: '。', romaji: '.', pos: 'punct' },
    ],
    english: 'I came from America.',
    fullRomaji: 'amerika kara kimashita.',
    register: 'polite',
  },
];

// Export all phrases grouped
export const allPhrases = {
  greetings: greetingPhrases,
  polite: politeExpressions,
  restaurant: restaurantPhrases,
  help: helpPhrases,
  directions: directionPhrases,
  introduction: introductionPhrases,
};

// Create survival phrases lesson
export const survivalPhrasesLesson: Lesson = {
  id: 'n5-survival-phrases',
  title: 'Survival Phrases',
  description: 'Essential Japanese phrases for daily situations - greetings, restaurants, asking for help',
  level: 'N5',
  category: 'phrases',
  moduleId: 'n5-basics',
  order: 1,
  prerequisites: [],
  estimatedMinutes: 30,
  sections: [
    {
      id: 'survival-intro',
      type: 'explanation',
      title: 'Essential Phrases',
      content: `These phrases will help you navigate basic situations in Japan.
Focus on pronunciation and when to use each phrase.

**Key patterns:**
- \`Xをください\` (X wo kudasai) = "X, please" (for objects)
- \`Xをおねがいします\` (X wo onegai shimasu) = "X, please" (more formal)
- \`Xはどこですか\` (X wa doko desu ka) = "Where is X?"`,
    },
    {
      id: 'survival-greetings',
      type: 'examples',
      title: 'Greetings',
      content: 'Basic greetings for different times of day',
      examples: greetingPhrases,
    },
    {
      id: 'survival-polite',
      type: 'examples',
      title: 'Polite Expressions',
      content: 'Thank you, excuse me, please',
      examples: politeExpressions,
    },
    {
      id: 'survival-restaurant',
      type: 'examples',
      title: 'At a Restaurant',
      content: 'Ordering food and paying',
      examples: restaurantPhrases,
    },
    {
      id: 'survival-help',
      type: 'examples',
      title: 'Asking for Help',
      content: 'When you need assistance or clarification',
      examples: helpPhrases,
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: [
    {
      id: 'survival-practice-1',
      type: 'multiple-choice',
      prompt: 'How do you say "Thank you" politely?',
      correctAnswers: ['arigatou gozaimasu'],
      wrongOptions: ['sumimasen', 'onegai shimasu', 'gomen nasai'],
      difficulty: 1,
      category: 'phrases',
    },
    {
      id: 'survival-practice-2',
      type: 'multiple-choice',
      prompt: 'What do you say before eating?',
      correctAnswers: ['itadakimasu'],
      wrongOptions: ['gochisousama deshita', 'oishii desu', 'arigatou'],
      difficulty: 1,
      category: 'phrases',
    },
    {
      id: 'survival-practice-3',
      type: 'jp-to-en',
      prompt: {
        id: 'sp3-prompt',
        chunks: [{ jp: 'すみません', romaji: 'sumimasen', pos: 'other' }],
        english: 'Excuse me / I\'m sorry',
        fullRomaji: 'sumimasen',
      },
      correctAnswers: ['excuse me', 'i\'m sorry', 'sorry'],
      difficulty: 1,
      category: 'phrases',
    },
  ],
  tags: ['survival', 'essential', 'beginner'],
};
