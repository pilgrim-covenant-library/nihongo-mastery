/**
 * N5 Reading Dialogues - Simple conversations for JLPT N5 level
 *
 * Each dialogue includes:
 * - Japanese text with chunks (romaji, gloss)
 * - English translation
 * - Cultural notes
 * - Comprehension questions
 */

import { JapaneseSentence, JapaneseChunk } from '@/types/content';

export interface DialogueCharacter {
  name: string;
  nameJp: string;
  role: string;
}

export interface DialogueLine {
  speaker: string;
  sentence: JapaneseSentence;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  questionJp?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Dialogue {
  id: string;
  title: string;
  titleJp: string;
  description: string;
  level: 'N5' | 'N4' | 'N3';
  setting: string;
  characters: DialogueCharacter[];
  lines: DialogueLine[];
  vocabulary: string[];
  grammarPoints: string[];
  culturalNotes: string[];
  comprehensionQuestions: ComprehensionQuestion[];
}

// Part of speech type
type POS = 'noun' | 'verb' | 'adj' | 'particle' | 'adverb' | 'conj' | 'aux' | 'punct' | 'cop' | 'other';

// Helper to create chunks
function chunk(jp: string, romaji: string, gloss: string, pos?: POS): JapaneseChunk {
  return { jp, romaji, gloss, pos };
}

// Helper to create sentence
function sentence(
  id: string,
  chunks: JapaneseChunk[],
  english: string,
  register?: 'polite' | 'plain' | 'formal' | 'casual'
): JapaneseSentence {
  // Generate fullRomaji from chunks (skip punctuation)
  const fullRomaji = chunks
    .filter((c) => c.pos !== 'punct')
    .map((c) => c.romaji)
    .join(' ');
  return { id, chunks, english, fullRomaji, register };
}

// ============================================
// Dialogue 1: Self-Introduction (自己紹介)
// ============================================
export const selfIntroduction: Dialogue = {
  id: 'dialogue-self-intro',
  title: 'Self-Introduction',
  titleJp: '自己紹介',
  description: 'Meeting someone new and introducing yourself',
  level: 'N5',
  setting: 'First day at a Japanese language school',
  characters: [
    { name: 'Tanaka', nameJp: '田中', role: 'Japanese student' },
    { name: 'Mike', nameJp: 'マイク', role: 'Foreign student' },
  ],
  lines: [
    {
      speaker: 'Tanaka',
      sentence: sentence('si-1', [
        chunk('はじめまして', 'hajimemashite', 'nice to meet you'),
        chunk('。', '.', '', 'punct'),
        chunk('田中', 'tanaka', 'Tanaka (name)'),
        chunk('です', 'desu', 'am/is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'Nice to meet you. I am Tanaka.', 'polite'),
    },
    {
      speaker: 'Mike',
      sentence: sentence('si-2', [
        chunk('はじめまして', 'hajimemashite', 'nice to meet you'),
        chunk('。', '.', '', 'punct'),
        chunk('マイク', 'maiku', 'Mike'),
        chunk('です', 'desu', 'am/is', 'cop'),
        chunk('。', '.', '', 'punct'),
        chunk('アメリカ', 'amerika', 'America'),
        chunk('から', 'kara', 'from', 'particle'),
        chunk('来ました', 'kimashita', 'came', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Nice to meet you. I am Mike. I came from America.', 'polite'),
    },
    {
      speaker: 'Tanaka',
      sentence: sentence('si-3', [
        chunk('そうですか', 'soudesuka', 'is that so'),
        chunk('。', '.', '', 'punct'),
        chunk('日本語', 'nihongo', 'Japanese language'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('勉強', 'benkyou', 'study'),
        chunk('して', 'shite', 'doing', 'verb'),
        chunk('います', 'imasu', 'are (continuous)', 'aux'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Is that so? Are you studying Japanese?', 'polite'),
    },
    {
      speaker: 'Mike',
      sentence: sentence('si-4', [
        chunk('はい', 'hai', 'yes'),
        chunk('、', ',', '', 'punct'),
        chunk('日本語', 'nihongo', 'Japanese language'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('三', 'san', 'three'),
        chunk('か月', 'kagetsu', 'months'),
        chunk('勉強', 'benkyou', 'study'),
        chunk('して', 'shite', 'doing', 'verb'),
        chunk('います', 'imasu', 'am (continuous)', 'aux'),
        chunk('。', '.', '', 'punct'),
      ], 'Yes, I have been studying Japanese for three months.', 'polite'),
    },
    {
      speaker: 'Tanaka',
      sentence: sentence('si-5', [
        chunk('すごい', 'sugoi', 'amazing'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('ね', 'ne', 'isn\'t it', 'particle'),
        chunk('！', '!', '', 'punct'),
        chunk('よろしく', 'yoroshiku', 'please treat me well'),
        chunk('お願いします', 'onegaishimasu', 'I request', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'That\'s amazing! Nice to meet you (please treat me well).', 'polite'),
    },
    {
      speaker: 'Mike',
      sentence: sentence('si-6', [
        chunk('こちらこそ', 'kochirakoso', 'likewise'),
        chunk('、', ',', '', 'punct'),
        chunk('よろしく', 'yoroshiku', 'please treat me well'),
        chunk('お願いします', 'onegaishimasu', 'I request', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Likewise, nice to meet you too.', 'polite'),
    },
  ],
  vocabulary: ['はじめまして', '～から来ました', '勉強する', 'よろしくお願いします'],
  grammarPoints: ['です (copula)', '～ています (continuous)', 'から (from)'],
  culturalNotes: [
    'はじめまして is only used when meeting someone for the first time.',
    'よろしくお願いします is a very important phrase showing respect and asking for favorable treatment.',
    'こちらこそ is used to return a compliment or greeting - "the pleasure is mine".',
  ],
  comprehensionQuestions: [
    {
      id: 'si-q1',
      question: 'Where is Mike from?',
      questionJp: 'マイクさんはどこから来ましたか？',
      options: ['Japan', 'America', 'England', 'Australia'],
      correctIndex: 1,
      explanation: 'Mike said "アメリカから来ました" (I came from America).',
    },
    {
      id: 'si-q2',
      question: 'How long has Mike been studying Japanese?',
      questionJp: 'マイクさんは日本語をどのくらい勉強していますか？',
      options: ['1 month', '2 months', '3 months', '6 months'],
      correctIndex: 2,
      explanation: 'Mike said "三か月勉強しています" (I have been studying for 3 months).',
    },
  ],
};

// ============================================
// Dialogue 2: At a Restaurant (レストランで)
// ============================================
export const atRestaurant: Dialogue = {
  id: 'dialogue-restaurant',
  title: 'At a Restaurant',
  titleJp: 'レストランで',
  description: 'Ordering food at a Japanese restaurant',
  level: 'N5',
  setting: 'A casual Japanese restaurant',
  characters: [
    { name: 'Customer', nameJp: 'お客さん', role: 'Restaurant customer' },
    { name: 'Staff', nameJp: '店員', role: 'Restaurant staff' },
  ],
  lines: [
    {
      speaker: 'Staff',
      sentence: sentence('rest-1', [
        chunk('いらっしゃいませ', 'irasshaimase', 'welcome'),
        chunk('！', '!', '', 'punct'),
        chunk('何', 'nan', 'what'),
        chunk('名', 'mei', 'people (counter)'),
        chunk('様', 'sama', '(honorific)'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Welcome! How many people?', 'formal'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('rest-2', [
        chunk('二人', 'futari', 'two people'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'Two people.', 'polite'),
    },
    {
      speaker: 'Staff',
      sentence: sentence('rest-3', [
        chunk('こちら', 'kochira', 'this way'),
        chunk('へ', 'e', 'to', 'particle'),
        chunk('どうぞ', 'douzo', 'please'),
        chunk('。', '.', '', 'punct'),
        chunk('メニュー', 'menyuu', 'menu'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'This way please. Here is the menu.', 'polite'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('rest-4', [
        chunk('すみません', 'sumimasen', 'excuse me'),
        chunk('、', ',', '', 'punct'),
        chunk('注文', 'chuumon', 'order'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('お願いします', 'onegaishimasu', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Excuse me, I would like to order please.', 'polite'),
    },
    {
      speaker: 'Staff',
      sentence: sentence('rest-5', [
        chunk('はい', 'hai', 'yes'),
        chunk('、', ',', '', 'punct'),
        chunk('何', 'nani', 'what'),
        chunk('に', 'ni', 'to', 'particle'),
        chunk('なさいます', 'nasaimasu', 'will you have (honorific)', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Yes, what would you like?', 'formal'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('rest-6', [
        chunk('ラーメン', 'raamen', 'ramen'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('一つ', 'hitotsu', 'one'),
        chunk('と', 'to', 'and', 'particle'),
        chunk('、', ',', '', 'punct'),
        chunk('餃子', 'gyouza', 'gyoza/dumplings'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('お願いします', 'onegaishimasu', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'One ramen and gyoza please.', 'polite'),
    },
    {
      speaker: 'Staff',
      sentence: sentence('rest-7', [
        chunk('お飲み物', 'onomimono', 'drinks (honorific)'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Any drinks?', 'formal'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('rest-8', [
        chunk('水', 'mizu', 'water'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('ください', 'kudasai', 'please give', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Water please.', 'polite'),
    },
    {
      speaker: 'Staff',
      sentence: sentence('rest-9', [
        chunk('かしこまりました', 'kashikomarimashita', 'certainly (formal)'),
        chunk('。', '.', '', 'punct'),
        chunk('少々', 'shoushou', 'a little'),
        chunk('お待ち', 'omachi', 'wait (honorific)'),
        chunk('ください', 'kudasai', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Certainly. Please wait a moment.', 'formal'),
    },
  ],
  vocabulary: ['いらっしゃいませ', '注文', 'メニュー', '～ください', '飲み物'],
  grammarPoints: ['を + ください', 'と (and)', 'counter words'],
  culturalNotes: [
    'いらっしゃいませ is said by staff when customers enter - no response is needed.',
    'かしこまりました is a very polite way to say "certainly" or "understood".',
    'Water (お水) is usually free at Japanese restaurants.',
    'It\'s common to call for service with すみません (excuse me).',
  ],
  comprehensionQuestions: [
    {
      id: 'rest-q1',
      question: 'How many people are in the customer\'s party?',
      options: ['1 person', '2 people', '3 people', '4 people'],
      correctIndex: 1,
      explanation: 'The customer said "二人です" (Two people).',
    },
    {
      id: 'rest-q2',
      question: 'What food did the customer order?',
      options: ['Sushi and tempura', 'Ramen and gyoza', 'Udon and rice', 'Curry and salad'],
      correctIndex: 1,
      explanation: 'The customer ordered "ラーメンを一つと、餃子" (One ramen and gyoza).',
    },
    {
      id: 'rest-q3',
      question: 'What drink did the customer request?',
      options: ['Tea', 'Beer', 'Water', 'Coffee'],
      correctIndex: 2,
      explanation: 'The customer asked for "水をください" (Water please).',
    },
  ],
};

// ============================================
// Dialogue 3: Asking Directions (道を聞く)
// ============================================
export const askingDirections: Dialogue = {
  id: 'dialogue-directions',
  title: 'Asking Directions',
  titleJp: '道を聞く',
  description: 'Asking for directions to the train station',
  level: 'N5',
  setting: 'On a street in Japan',
  characters: [
    { name: 'Tourist', nameJp: '観光客', role: 'Lost tourist' },
    { name: 'Local', nameJp: '地元の人', role: 'Helpful local' },
  ],
  lines: [
    {
      speaker: 'Tourist',
      sentence: sentence('dir-1', [
        chunk('すみません', 'sumimasen', 'excuse me'),
        chunk('。', '.', '', 'punct'),
        chunk('駅', 'eki', 'station'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('どこ', 'doko', 'where'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Excuse me. Where is the station?', 'polite'),
    },
    {
      speaker: 'Local',
      sentence: sentence('dir-2', [
        chunk('駅', 'eki', 'station'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
        chunk('この', 'kono', 'this'),
        chunk('道', 'michi', 'road'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('まっすぐ', 'massugu', 'straight'),
        chunk('行って', 'itte', 'go (te-form)', 'verb'),
        chunk('ください', 'kudasai', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'The station? Please go straight on this road.', 'polite'),
    },
    {
      speaker: 'Tourist',
      sentence: sentence('dir-3', [
        chunk('まっすぐ', 'massugu', 'straight'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('ね', 'ne', 'right?', 'particle'),
        chunk('。', '.', '', 'punct'),
      ], 'Straight, right?', 'polite'),
    },
    {
      speaker: 'Local',
      sentence: sentence('dir-4', [
        chunk('はい', 'hai', 'yes'),
        chunk('。', '.', '', 'punct'),
        chunk('それから', 'sorekara', 'then'),
        chunk('、', ',', '', 'punct'),
        chunk('二つ目', 'futatsume', 'second'),
        chunk('の', 'no', '(possessive)', 'particle'),
        chunk('信号', 'shingou', 'traffic light'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('右', 'migi', 'right'),
        chunk('に', 'ni', 'to', 'particle'),
        chunk('曲がって', 'magatte', 'turn (te-form)', 'verb'),
        chunk('ください', 'kudasai', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Yes. Then, please turn right at the second traffic light.', 'polite'),
    },
    {
      speaker: 'Tourist',
      sentence: sentence('dir-5', [
        chunk('二つ目', 'futatsume', 'second'),
        chunk('の', 'no', '(possessive)', 'particle'),
        chunk('信号', 'shingou', 'traffic light'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('右', 'migi', 'right'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('ね', 'ne', 'right?', 'particle'),
        chunk('。', '.', '', 'punct'),
      ], 'Right at the second traffic light, right?', 'polite'),
    },
    {
      speaker: 'Local',
      sentence: sentence('dir-6', [
        chunk('はい', 'hai', 'yes'),
        chunk('、', ',', '', 'punct'),
        chunk('そうです', 'soudesu', 'that\'s right'),
        chunk('。', '.', '', 'punct'),
        chunk('駅', 'eki', 'station'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('左', 'hidari', 'left'),
        chunk('に', 'ni', 'on', 'particle'),
        chunk('あります', 'arimasu', 'exists', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Yes, that\'s right. The station is on the left.', 'polite'),
    },
    {
      speaker: 'Tourist',
      sentence: sentence('dir-7', [
        chunk('ありがとう', 'arigatou', 'thank you'),
        chunk('ございます', 'gozaimasu', '(polite)', 'aux'),
        chunk('！', '!', '', 'punct'),
      ], 'Thank you very much!', 'polite'),
    },
    {
      speaker: 'Local',
      sentence: sentence('dir-8', [
        chunk('どういたしまして', 'douitashimashite', 'you\'re welcome'),
        chunk('。', '.', '', 'punct'),
        chunk('気をつけて', 'kiotsukete', 'take care', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'You\'re welcome. Take care.', 'polite'),
    },
  ],
  vocabulary: ['駅', 'まっすぐ', '右', '左', '信号', '曲がる'],
  grammarPoints: ['～てください (request)', 'を + direction verb', '～目 (ordinal)'],
  culturalNotes: [
    'Japanese people often repeat directions back to confirm they understood.',
    '気をつけて is a common farewell meaning "be careful" or "take care".',
    'Using ね at the end of a sentence invites confirmation from the listener.',
  ],
  comprehensionQuestions: [
    {
      id: 'dir-q1',
      question: 'What should the tourist do first?',
      options: ['Turn left', 'Go straight', 'Turn right', 'Go back'],
      correctIndex: 1,
      explanation: 'The local said "この道をまっすぐ行ってください" (Go straight on this road).',
    },
    {
      id: 'dir-q2',
      question: 'At which traffic light should they turn?',
      options: ['First', 'Second', 'Third', 'Fourth'],
      correctIndex: 1,
      explanation: 'The local said "二つ目の信号を右に曲がってください" (Turn right at the second traffic light).',
    },
    {
      id: 'dir-q3',
      question: 'Which side is the station on?',
      options: ['Right side', 'Left side', 'Straight ahead', 'Behind'],
      correctIndex: 1,
      explanation: 'The local said "駅は左にあります" (The station is on the left).',
    },
  ],
};

// ============================================
// Dialogue 4: Shopping (買い物)
// ============================================
export const shopping: Dialogue = {
  id: 'dialogue-shopping',
  title: 'Shopping',
  titleJp: '買い物',
  description: 'Buying clothes at a department store',
  level: 'N5',
  setting: 'A clothing store',
  characters: [
    { name: 'Customer', nameJp: 'お客さん', role: 'Shopper' },
    { name: 'Clerk', nameJp: '店員', role: 'Store clerk' },
  ],
  lines: [
    {
      speaker: 'Clerk',
      sentence: sentence('shop-1', [
        chunk('いらっしゃいませ', 'irasshaimase', 'welcome'),
        chunk('。', '.', '', 'punct'),
        chunk('何', 'nani', 'what'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('お探し', 'osagashi', 'looking for (honorific)'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Welcome. What are you looking for?', 'formal'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('shop-2', [
        chunk('シャツ', 'shatsu', 'shirt'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('探して', 'sagashite', 'looking for', 'verb'),
        chunk('います', 'imasu', 'am', 'aux'),
        chunk('。', '.', '', 'punct'),
      ], 'I\'m looking for a shirt.', 'polite'),
    },
    {
      speaker: 'Clerk',
      sentence: sentence('shop-3', [
        chunk('シャツ', 'shatsu', 'shirt'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('こちら', 'kochira', 'here'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
        chunk('サイズ', 'saizu', 'size'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Shirts are here. What size?', 'polite'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('shop-4', [
        chunk('M', 'emu', 'M (medium)'),
        chunk('サイズ', 'saizu', 'size'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('ください', 'kudasai', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'M size please.', 'polite'),
    },
    {
      speaker: 'Clerk',
      sentence: sentence('shop-5', [
        chunk('この', 'kono', 'this'),
        chunk('青い', 'aoi', 'blue', 'adj'),
        chunk('の', 'no', 'one', 'particle'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('いかがです', 'ikagadesu', 'how about (polite)', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'How about this blue one?', 'formal'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('shop-6', [
        chunk('いいです', 'iidesu', 'it\'s good'),
        chunk('ね', 'ne', '', 'particle'),
        chunk('。', '.', '', 'punct'),
        chunk('いくら', 'ikura', 'how much'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'It\'s nice. How much is it?', 'polite'),
    },
    {
      speaker: 'Clerk',
      sentence: sentence('shop-7', [
        chunk('三千円', 'sanzen en', '3000 yen'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'It\'s 3000 yen.', 'polite'),
    },
    {
      speaker: 'Customer',
      sentence: sentence('shop-8', [
        chunk('じゃあ', 'jaa', 'then'),
        chunk('、', ',', '', 'punct'),
        chunk('これ', 'kore', 'this'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('ください', 'kudasai', 'please', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Then, I\'ll take this please.', 'polite'),
    },
    {
      speaker: 'Clerk',
      sentence: sentence('shop-9', [
        chunk('ありがとうございます', 'arigatougozaimasu', 'thank you very much'),
        chunk('。', '.', '', 'punct'),
        chunk('お会計', 'okaikei', 'payment'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('あちら', 'achira', 'over there'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'Thank you very much. The register is over there.', 'polite'),
    },
  ],
  vocabulary: ['シャツ', 'サイズ', '青い', 'いくら', '円', 'お会計'],
  grammarPoints: ['～ています (looking for)', 'いかがですか (polite suggestion)', 'これ/それ/あれ'],
  culturalNotes: [
    'いかがですか is a polite way to make suggestions or ask opinions.',
    'Japanese currency (円/yen) doesn\'t have decimal places.',
    'Payment areas are often separate from where you browse in Japanese stores.',
  ],
  comprehensionQuestions: [
    {
      id: 'shop-q1',
      question: 'What is the customer looking for?',
      options: ['Pants', 'Shirt', 'Shoes', 'Hat'],
      correctIndex: 1,
      explanation: 'The customer said "シャツを探しています" (I\'m looking for a shirt).',
    },
    {
      id: 'shop-q2',
      question: 'What size does the customer want?',
      options: ['S', 'M', 'L', 'XL'],
      correctIndex: 1,
      explanation: 'The customer said "Mサイズをください" (M size please).',
    },
    {
      id: 'shop-q3',
      question: 'How much is the shirt?',
      options: ['1000 yen', '2000 yen', '3000 yen', '5000 yen'],
      correctIndex: 2,
      explanation: 'The clerk said "三千円です" (It\'s 3000 yen).',
    },
  ],
};

// ============================================
// Dialogue 5: Making Plans (予定を立てる)
// ============================================
export const makingPlans: Dialogue = {
  id: 'dialogue-plans',
  title: 'Making Plans',
  titleJp: '予定を立てる',
  description: 'Friends making weekend plans',
  level: 'N5',
  setting: 'Chatting after class',
  characters: [
    { name: 'Yuki', nameJp: 'ゆき', role: 'Student' },
    { name: 'Ken', nameJp: 'けん', role: 'Student' },
  ],
  lines: [
    {
      speaker: 'Yuki',
      sentence: sentence('plan-1', [
        chunk('けん', 'ken', 'Ken'),
        chunk('さん', 'san', 'Mr./Ms.'),
        chunk('、', ',', '', 'punct'),
        chunk('週末', 'shuumatsu', 'weekend'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('何', 'nani', 'what'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('します', 'shimasu', 'will do', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Ken, what will you do this weekend?', 'polite'),
    },
    {
      speaker: 'Ken',
      sentence: sentence('plan-2', [
        chunk('まだ', 'mada', 'not yet'),
        chunk('決めて', 'kimete', 'decided', 'verb'),
        chunk('いません', 'imasen', 'haven\'t', 'aux'),
        chunk('。', '.', '', 'punct'),
        chunk('ゆき', 'yuki', 'Yuki'),
        chunk('さん', 'san', 'Ms.'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'I haven\'t decided yet. How about you, Yuki?', 'polite'),
    },
    {
      speaker: 'Yuki',
      sentence: sentence('plan-3', [
        chunk('映画', 'eiga', 'movie'),
        chunk('を', 'o', '(object marker)', 'particle'),
        chunk('見', 'mi', 'see', 'verb'),
        chunk('たい', 'tai', 'want to', 'aux'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
        chunk('一緒に', 'isshoni', 'together'),
        chunk('行きません', 'ikimasen', 'won\'t go', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'I want to watch a movie. Won\'t you come with me?', 'polite'),
    },
    {
      speaker: 'Ken',
      sentence: sentence('plan-4', [
        chunk('いいです', 'iidesu', 'sounds good'),
        chunk('ね', 'ne', '', 'particle'),
        chunk('！', '!', '', 'punct'),
        chunk('何', 'nan', 'what'),
        chunk('時', 'ji', 'o\'clock'),
        chunk('に', 'ni', 'at', 'particle'),
        chunk('会います', 'aimasu', 'meet', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'Sounds good! What time shall we meet?', 'polite'),
    },
    {
      speaker: 'Yuki',
      sentence: sentence('plan-5', [
        chunk('土曜日', 'doyoubi', 'Saturday'),
        chunk('の', 'no', '(possessive)', 'particle'),
        chunk('午後', 'gogo', 'afternoon'),
        chunk('二時', 'niji', '2 o\'clock'),
        chunk('は', 'wa', '(topic marker)', 'particle'),
        chunk('どうです', 'doudesu', 'how about', 'verb'),
        chunk('か', 'ka', '?', 'particle'),
        chunk('？', '?', '', 'punct'),
      ], 'How about Saturday at 2pm?', 'polite'),
    },
    {
      speaker: 'Ken',
      sentence: sentence('plan-6', [
        chunk('土曜日', 'doyoubi', 'Saturday'),
        chunk('の', 'no', '(possessive)', 'particle'),
        chunk('二時', 'niji', '2 o\'clock'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('ね', 'ne', 'right?', 'particle'),
        chunk('。', '.', '', 'punct'),
        chunk('大丈夫', 'daijoubu', 'okay'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('。', '.', '', 'punct'),
      ], 'Saturday at 2, right? That\'s fine.', 'polite'),
    },
    {
      speaker: 'Yuki',
      sentence: sentence('plan-7', [
        chunk('駅', 'eki', 'station'),
        chunk('の', 'no', '(possessive)', 'particle'),
        chunk('前', 'mae', 'front'),
        chunk('で', 'de', 'at', 'particle'),
        chunk('会いましょう', 'aimashou', 'let\'s meet', 'verb'),
        chunk('。', '.', '', 'punct'),
      ], 'Let\'s meet in front of the station.', 'polite'),
    },
    {
      speaker: 'Ken',
      sentence: sentence('plan-8', [
        chunk('わかりました', 'wakarimashita', 'understood'),
        chunk('。', '.', '', 'punct'),
        chunk('楽しみ', 'tanoshimi', 'looking forward to'),
        chunk('です', 'desu', 'is', 'cop'),
        chunk('！', '!', '', 'punct'),
      ], 'Got it. I\'m looking forward to it!', 'polite'),
    },
  ],
  vocabulary: ['週末', '映画', '一緒に', '土曜日', '午後', '楽しみ'],
  grammarPoints: ['～たいです (want to)', '～ませんか (invitation)', '～ましょう (let\'s)'],
  culturalNotes: [
    '～ませんか is a softer, more polite way to invite someone than ～ましょうか.',
    'Japanese often confirm details by repeating them back with ね.',
    '楽しみです expresses anticipation and is commonly used when plans are made.',
  ],
  comprehensionQuestions: [
    {
      id: 'plan-q1',
      question: 'What does Yuki want to do?',
      options: ['Go shopping', 'Watch a movie', 'Eat dinner', 'Study'],
      correctIndex: 1,
      explanation: 'Yuki said "映画を見たいです" (I want to watch a movie).',
    },
    {
      id: 'plan-q2',
      question: 'What day are they meeting?',
      options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
      correctIndex: 1,
      explanation: 'They agreed on "土曜日の午後二時" (Saturday at 2pm).',
    },
    {
      id: 'plan-q3',
      question: 'Where will they meet?',
      options: ['At school', 'At the movie theater', 'In front of the station', 'At a cafe'],
      correctIndex: 2,
      explanation: 'Yuki said "駅の前で会いましょう" (Let\'s meet in front of the station).',
    },
  ],
};

// Export all dialogues
export const allDialogues: Dialogue[] = [
  selfIntroduction,
  atRestaurant,
  askingDirections,
  shopping,
  makingPlans,
];

// Get dialogue by ID
export function getDialogueById(id: string): Dialogue | undefined {
  return allDialogues.find((d) => d.id === id);
}

// Get dialogues by level
export function getDialoguesByLevel(level: 'N5' | 'N4' | 'N3'): Dialogue[] {
  return allDialogues.filter((d) => d.level === level);
}
