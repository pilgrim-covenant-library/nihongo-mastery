/**
 * Kana Lesson Content - Structured lessons for Hiragana and Katakana
 *
 * These lessons present kana in a pedagogical order, building from vowels
 * through consonant rows, with practice sections and mnemonics.
 */

import { Lesson, LessonSection, PracticeQuestion, JapaneseSentence } from '@/types/content';
import { basicHiragana, dakutenHiragana, handakutenHiragana, comboHiragana } from './hiragana';
import { basicKatakana, dakutenKatakana, handakutenKatakana, comboKatakana } from './katakana';

// Helper to create kana display sections
function createKanaSection(
  kanaList: typeof basicHiragana,
  title: string,
  description: string
): LessonSection {
  const content = kanaList.map(k =>
    `**${k.hiragana}** (${k.romaji}) - ${k.mnemonic || 'No mnemonic available'}`
  ).join('\n\n');

  return {
    id: `section-${title.toLowerCase().replace(/\s+/g, '-')}`,
    type: 'explanation',
    title,
    content: `${description}\n\n${content}`,
  };
}

// Helper to create practice questions for kana recognition
function createKanaPractice(
  kanaList: typeof basicHiragana,
  mode: 'hiragana' | 'katakana'
): PracticeQuestion[] {
  return kanaList.map((k, i) => ({
    id: `practice-${k.id}`,
    type: 'kana-reading' as const,
    prompt: mode === 'hiragana' ? k.hiragana : k.katakana,
    correctAnswers: [k.romaji],
    difficulty: 1,
    category: 'kana' as const,
    hints: k.mnemonic ? [k.mnemonic] : undefined,
  }));
}

// ============================================================
// HIRAGANA LESSONS
// ============================================================

// Lesson 1: Vowels (あ行)
export const hiraganaVowelsLesson: Lesson = {
  id: 'n5-hiragana-vowels',
  title: 'Hiragana Vowels (あ行)',
  description: 'Learn the 5 vowel sounds - the foundation of Japanese pronunciation',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 1,
  prerequisites: [],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-vowels',
      type: 'explanation',
      title: 'Introduction to Hiragana',
      content: `Hiragana (ひらがな) is one of the three Japanese writing systems. It consists of 46 basic characters, each representing a syllable sound.

We'll start with the 5 vowels, which form the foundation of all Japanese sounds:

**あ (a)** - like "ah" in "father"
**い (i)** - like "ee" in "feet"
**う (u)** - like "oo" in "food" (but with unrounded lips)
**え (e)** - like "e" in "pet"
**お (o)** - like "o" in "go"

Every Japanese syllable contains one of these vowel sounds!`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'a'),
      'The Vowels',
      'Study each vowel and its mnemonic to help you remember:'
    ),
    {
      id: 'vowels-tips',
      type: 'cultural-note',
      title: 'Pronunciation Tips',
      content: `Japanese vowels are "pure" sounds - they don't glide like English vowels. The う (u) is especially different: keep your lips relaxed and unrounded, unlike the English "oo" sound. Practice saying each vowel cleanly without any glide.`,
    },
    {
      id: 'practice-section',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your knowledge of the vowels with these exercises.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'a'), 'hiragana'),
  tags: ['hiragana', 'vowels', 'beginner'],
};

// Lesson 2: K-row (か行)
export const hiraganaKRowLesson: Lesson = {
  id: 'n5-hiragana-k-row',
  title: 'Hiragana K-Row (か行)',
  description: 'Learn the K-consonant sounds: ka, ki, ku, ke, ko',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 2,
  prerequisites: ['n5-hiragana-vowels'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-k-row',
      type: 'explanation',
      title: 'The K-Row',
      content: `Now we add the "k" consonant to our vowels to create the か行 (ka-gyō):

**か (ka)** - like "ca" in "car"
**き (ki)** - like "key"
**く (ku)** - like "coo" in "cool"
**け (ke)** - like "ke" in "kept"
**こ (ko)** - like "co" in "coat"

Notice the pattern: each consonant row follows the same vowel order (a, i, u, e, o).`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'k'),
      'K-Row Characters',
      'Memorize these characters with their mnemonics:'
    ),
    {
      id: 'k-words',
      type: 'examples',
      title: 'Example Words',
      content: 'Here are some simple words using only vowels and K-row characters:',
      examples: [
        {
          id: 'ex-koi',
          chunks: [{ jp: 'こい', romaji: 'koi' }],
          english: 'carp (fish)',
          fullRomaji: 'koi',
        },
        {
          id: 'ex-eki',
          chunks: [{ jp: 'えき', romaji: 'eki' }],
          english: 'station',
          fullRomaji: 'eki',
        },
        {
          id: 'ex-koe',
          chunks: [{ jp: 'こえ', romaji: 'koe' }],
          english: 'voice',
          fullRomaji: 'koe',
        },
      ],
    },
    {
      id: 'practice-k',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the K-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'k'), 'hiragana'),
  tags: ['hiragana', 'k-row', 'beginner'],
};

// Lesson 3: S-row (さ行)
export const hiraganaSRowLesson: Lesson = {
  id: 'n5-hiragana-s-row',
  title: 'Hiragana S-Row (さ行)',
  description: 'Learn the S-consonant sounds: sa, shi, su, se, so',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 3,
  prerequisites: ['n5-hiragana-k-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-s-row',
      type: 'explanation',
      title: 'The S-Row (with a twist!)',
      content: `The S-row introduces our first irregular sound. Notice that し is "shi" not "si":

**さ (sa)** - like "sa" in "saw"
**し (shi)** - like "she" (NOT "si"!)
**す (su)** - like "sue"
**せ (se)** - like "se" in "set"
**そ (so)** - like "so" in "soap"

⚠️ Important: し sounds like "shi" (as in "sheep"), not "si". This is a common confusion point!`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 's'),
      'S-Row Characters',
      'Pay special attention to し (shi):'
    ),
    {
      id: 's-lookalikes',
      type: 'cultural-note',
      title: 'Watch Out!',
      content: `し (shi) and つ (tsu) look similar but are different! し curves more gently like a fishing hook, while つ has a sharper curve. Practice telling them apart early to avoid confusion.`,
    },
    {
      id: 'practice-s',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the S-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 's'), 'hiragana'),
  tags: ['hiragana', 's-row', 'beginner'],
};

// Lesson 4: T-row (た行)
export const hiraganaTRowLesson: Lesson = {
  id: 'n5-hiragana-t-row',
  title: 'Hiragana T-Row (た行)',
  description: 'Learn the T-consonant sounds: ta, chi, tsu, te, to',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 4,
  prerequisites: ['n5-hiragana-s-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-t-row',
      type: 'explanation',
      title: 'The T-Row (Two Irregulars!)',
      content: `The T-row has TWO irregular sounds. Both ち and つ don't follow the expected pattern:

**た (ta)** - like "ta" in "top"
**ち (chi)** - like "chi" in "cheese" (NOT "ti"!)
**つ (tsu)** - like "tsu" in "tsunami" (NOT "tu"!)
**て (te)** - like "te" in "ten"
**と (to)** - like "toe"

⚠️ Remember:
- ち = "chi" (like "cheese")
- つ = "tsu" (like "tsunami")`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 't'),
      'T-Row Characters',
      'These two irregulars are essential - memorize them well:'
    ),
    {
      id: 't-practice-words',
      type: 'examples',
      title: 'Example Words',
      content: 'Words using T-row characters:',
      examples: [
        {
          id: 'ex-te',
          chunks: [{ jp: 'て', romaji: 'te' }],
          english: 'hand',
          fullRomaji: 'te',
        },
        {
          id: 'ex-tsuki',
          chunks: [{ jp: 'つき', romaji: 'tsuki' }],
          english: 'moon',
          fullRomaji: 'tsuki',
        },
        {
          id: 'ex-chi',
          chunks: [{ jp: 'ち', romaji: 'chi' }],
          english: 'blood',
          fullRomaji: 'chi',
        },
      ],
    },
    {
      id: 'practice-t',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the T-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 't'), 'hiragana'),
  tags: ['hiragana', 't-row', 'beginner'],
};

// Lesson 5: N-row (な行)
export const hiraganaNRowLesson: Lesson = {
  id: 'n5-hiragana-n-row',
  title: 'Hiragana N-Row (な行)',
  description: 'Learn the N-consonant sounds: na, ni, nu, ne, no',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 5,
  prerequisites: ['n5-hiragana-t-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-n-row',
      type: 'explanation',
      title: 'The N-Row',
      content: `Good news - the N-row is completely regular!

**な (na)** - like "na" in "nap"
**に (ni)** - like "knee"
**ぬ (nu)** - like "noo" in "noodle"
**ね (ne)** - like "ne" in "neck"
**の (no)** - like "no"

The character の is very common as the possessive particle (like 's in English).`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'n' && k.column !== 'n'),
      'N-Row Characters',
      'These characters are straightforward:'
    ),
    {
      id: 'n-words',
      type: 'examples',
      title: 'Example Words',
      content: 'Common words with N-row characters:',
      examples: [
        {
          id: 'ex-neko',
          chunks: [{ jp: 'ねこ', romaji: 'neko' }],
          english: 'cat',
          fullRomaji: 'neko',
        },
        {
          id: 'ex-niku',
          chunks: [{ jp: 'にく', romaji: 'niku' }],
          english: 'meat',
          fullRomaji: 'niku',
        },
        {
          id: 'ex-inu',
          chunks: [{ jp: 'いぬ', romaji: 'inu' }],
          english: 'dog',
          fullRomaji: 'inu',
        },
      ],
    },
    {
      id: 'practice-n',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the N-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'n' && k.column !== 'n'), 'hiragana'),
  tags: ['hiragana', 'n-row', 'beginner'],
};

// Lesson 6: H-row (は行)
export const hiraganaHRowLesson: Lesson = {
  id: 'n5-hiragana-h-row',
  title: 'Hiragana H-Row (は行)',
  description: 'Learn the H-consonant sounds: ha, hi, fu, he, ho',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 6,
  prerequisites: ['n5-hiragana-n-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-h-row',
      type: 'explanation',
      title: 'The H-Row (Another Irregular!)',
      content: `The H-row has one irregular: ふ is "fu" not "hu":

**は (ha)** - like "ha" in "ha ha"
**ひ (hi)** - like "he" in "he"
**ふ (fu)** - between "fu" and "hu" (NOT "hu"!)
**へ (he)** - like "he" in "help"
**ほ (ho)** - like "ho" in "hope"

⚠️ Special note: ふ is made by blowing air through loosely pursed lips - it's softer than the English "f".

⚠️ Grammar note: When used as a particle, は is pronounced "wa" and へ is pronounced "e".`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'h'),
      'H-Row Characters',
      'Pay attention to ふ (fu):'
    ),
    {
      id: 'h-particle-note',
      type: 'cultural-note',
      title: 'Important Grammar Note',
      content: `The character は has two readings: "ha" in words like はし (chopsticks), but "wa" when used as the topic particle. Similarly, へ is "he" in words but "e" as the direction particle. We'll cover these particles later!`,
    },
    {
      id: 'practice-h',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the H-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'h'), 'hiragana'),
  tags: ['hiragana', 'h-row', 'beginner'],
};

// Lesson 7: M-row (ま行)
export const hiraganaMRowLesson: Lesson = {
  id: 'n5-hiragana-m-row',
  title: 'Hiragana M-Row (ま行)',
  description: 'Learn the M-consonant sounds: ma, mi, mu, me, mo',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 7,
  prerequisites: ['n5-hiragana-h-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-m-row',
      type: 'explanation',
      title: 'The M-Row',
      content: `The M-row is completely regular!

**ま (ma)** - like "ma" in "mom"
**み (mi)** - like "me"
**む (mu)** - like "moo"
**め (me)** - like "me" in "met"
**も (mo)** - like "mo" in "more"

These characters often appear in common words.`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'm'),
      'M-Row Characters',
      'Study these regular characters:'
    ),
    {
      id: 'm-words',
      type: 'examples',
      title: 'Example Words',
      content: 'Common words with M-row characters:',
      examples: [
        {
          id: 'ex-mimi',
          chunks: [{ jp: 'みみ', romaji: 'mimi' }],
          english: 'ear',
          fullRomaji: 'mimi',
        },
        {
          id: 'ex-mizu',
          chunks: [{ jp: 'みず', romaji: 'mizu' }],
          english: 'water',
          fullRomaji: 'mizu',
        },
        {
          id: 'ex-me',
          chunks: [{ jp: 'め', romaji: 'me' }],
          english: 'eye',
          fullRomaji: 'me',
        },
      ],
    },
    {
      id: 'practice-m',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the M-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'm'), 'hiragana'),
  tags: ['hiragana', 'm-row', 'beginner'],
};

// Lesson 8: Y-row (や行)
export const hiraganaYRowLesson: Lesson = {
  id: 'n5-hiragana-y-row',
  title: 'Hiragana Y-Row (や行)',
  description: 'Learn the Y-consonant sounds: ya, yu, yo',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 8,
  prerequisites: ['n5-hiragana-m-row'],
  estimatedMinutes: 10,
  sections: [
    {
      id: 'intro-y-row',
      type: 'explanation',
      title: 'The Y-Row (Only 3!)',
      content: `The Y-row only has 3 characters (no yi or ye sounds exist in modern Japanese):

**や (ya)** - like "ya" in "yard"
**ゆ (yu)** - like "you"
**よ (yo)** - like "yo" in "yoke"

These characters are important because small versions (ゃ, ゅ, ょ) are used to create combination sounds!`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'y'),
      'Y-Row Characters',
      'Only three to learn:'
    ),
    {
      id: 'y-small-note',
      type: 'cultural-note',
      title: 'Coming Up: Small Y Characters',
      content: `Later you'll learn that small versions of these (ゃ, ゅ, ょ) combine with other characters. For example: き + ゃ = きゃ (kya). This is called "yōon" (拗音) and greatly expands the range of Japanese sounds.`,
    },
    {
      id: 'practice-y',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the Y-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'y'), 'hiragana'),
  tags: ['hiragana', 'y-row', 'beginner'],
};

// Lesson 9: R-row (ら行)
export const hiraganaRRowLesson: Lesson = {
  id: 'n5-hiragana-r-row',
  title: 'Hiragana R-Row (ら行)',
  description: 'Learn the R-consonant sounds: ra, ri, ru, re, ro',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 9,
  prerequisites: ['n5-hiragana-y-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-r-row',
      type: 'explanation',
      title: 'The R-Row (Japanese R!)',
      content: `The R-row introduces the unique Japanese "r" sound:

**ら (ra)** - Japanese "r" + a
**り (ri)** - Japanese "r" + i
**る (ru)** - Japanese "r" + u
**れ (re)** - Japanese "r" + e
**ろ (ro)** - Japanese "r" + o

⚠️ The Japanese "r" is NOT like English "r" or "l". It's a quick tap of the tongue against the ridge behind your upper teeth - similar to the "tt" in "butter" or "d" in "ladder" in American English.`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'r'),
      'R-Row Characters',
      'Practice the unique Japanese R sound:'
    ),
    {
      id: 'r-pronunciation',
      type: 'cultural-note',
      title: 'Mastering the Japanese R',
      content: `Many learners struggle with the Japanese "r" because it sounds like something between English R, L, and D. The key is a single quick tap (called a "flap") of the tongue tip against the alveolar ridge. Think of saying "butter" quickly in American English - that middle sound is close to Japanese "r".`,
    },
    {
      id: 'practice-r',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the R-row characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicHiragana.filter(k => k.row === 'r'), 'hiragana'),
  tags: ['hiragana', 'r-row', 'beginner'],
};

// Lesson 10: W-row and N (わ行 + ん)
export const hiraganaWRowLesson: Lesson = {
  id: 'n5-hiragana-w-row',
  title: 'Hiragana W-Row & N (わ行・ん)',
  description: 'Learn wa, wo, and the standalone n',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 10,
  prerequisites: ['n5-hiragana-r-row'],
  estimatedMinutes: 15,
  sections: [
    {
      id: 'intro-w-row',
      type: 'explanation',
      title: 'The Final Characters',
      content: `We're almost done with basic hiragana! The W-row and standalone N:

**わ (wa)** - like "wa" in "water"
**を (wo/o)** - like "o" (used only as the object particle)
**ん (n)** - like "n" in "sun" (the only consonant that can end a syllable!)

⚠️ を is special: it's only used as the object particle (marking the direct object). In words, you use お for the "o" sound.`,
    },
    createKanaSection(
      basicHiragana.filter(k => k.row === 'w' || (k.row === 'n' && k.column === 'n')),
      'W-Row & N Characters',
      'The final basic characters:'
    ),
    {
      id: 'n-note',
      type: 'cultural-note',
      title: 'The Special ん',
      content: `The character ん is unique - it's the only hiragana that represents a consonant by itself (not consonant + vowel). It can only appear at the end of a syllable or before another consonant. The pronunciation changes slightly depending on what follows: before b/m/p it sounds like "m", before n/t/d it sounds like "n", and before k/g it can sound like "ng".`,
    },
    {
      id: 'complete-chart',
      type: 'summary',
      title: 'Congratulations!',
      content: `You've now learned all 46 basic hiragana characters!

あ い う え お
か き く け こ
さ し す せ そ
た ち つ て と
な に ぬ ね の
は ひ ふ へ ほ
ま み む め も
や ゆ よ
ら り る れ ろ
わ を ん

Next, we'll learn about dakuten (voiced sounds) and combination characters.`,
    },
    {
      id: 'practice-w',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of the final characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(
    basicHiragana.filter(k => k.row === 'w' || (k.row === 'n' && k.column === 'n')),
    'hiragana'
  ),
  tags: ['hiragana', 'w-row', 'beginner'],
};

// Lesson 11: Dakuten (濁音)
export const hiraganaDakutenLesson: Lesson = {
  id: 'n5-hiragana-dakuten',
  title: 'Hiragana Dakuten (濁音)',
  description: 'Learn voiced consonants: ga, za, da, ba sounds',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 11,
  prerequisites: ['n5-hiragana-w-row'],
  estimatedMinutes: 20,
  sections: [
    {
      id: 'intro-dakuten',
      type: 'explanation',
      title: 'Voiced Sounds (Dakuten)',
      content: `Dakuten (濁点) are the two small marks (゛) added to certain hiragana to "voice" them:

**K → G**: か → が (ka → ga)
**S → Z**: さ → ざ (sa → za) *but し → じ (shi → ji)
**T → D**: た → だ (ta → da) *but ち → ぢ (chi → ji), つ → づ (tsu → zu)
**H → B**: は → ば (ha → ba)

The dakuten transforms unvoiced consonants into their voiced equivalents. Feel your throat - voiced sounds vibrate, unvoiced don't!`,
    },
    createKanaSection(
      dakutenHiragana.filter(k => k.row === 'g'),
      'G-Row (が行)',
      'K-row becomes G-row:'
    ),
    createKanaSection(
      dakutenHiragana.filter(k => k.row === 'z'),
      'Z-Row (ざ行)',
      'S-row becomes Z-row (note: じ is "ji"):'
    ),
    createKanaSection(
      dakutenHiragana.filter(k => k.row === 'd'),
      'D-Row (だ行)',
      'T-row becomes D-row (ぢ and づ are rare):'
    ),
    createKanaSection(
      dakutenHiragana.filter(k => k.row === 'b'),
      'B-Row (ば行)',
      'H-row becomes B-row:'
    ),
    {
      id: 'practice-dakuten',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of dakuten characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(dakutenHiragana, 'hiragana'),
  tags: ['hiragana', 'dakuten', 'beginner'],
};

// Lesson 12: Combination Sounds (拗音)
export const hiraganaCombosLesson: Lesson = {
  id: 'n5-hiragana-combos',
  title: 'Hiragana Combinations (拗音)',
  description: 'Learn combination sounds: kya, sha, cha, etc.',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 12,
  prerequisites: ['n5-hiragana-dakuten'],
  estimatedMinutes: 25,
  sections: [
    {
      id: 'intro-combos',
      type: 'explanation',
      title: 'Combination Sounds (Yōon)',
      content: `Yōon (拗音) are formed by combining an i-column character with a small や, ゆ, or よ:

**き + ゃ = きゃ (kya)**
**し + ゅ = しゅ (shu)**
**ち + ょ = ちょ (cho)**

The small character (ゃ, ゅ, ょ) is written smaller and combines with the previous sound into one syllable.

Common combinations:
- きゃ きゅ きょ (kya, kyu, kyo)
- しゃ しゅ しょ (sha, shu, sho)
- ちゃ ちゅ ちょ (cha, chu, cho)
- にゃ にゅ にょ (nya, nyu, nyo)
- ひゃ ひゅ ひょ (hya, hyu, hyo)
- みゃ みゅ みょ (mya, myu, myo)
- りゃ りゅ りょ (rya, ryu, ryo)

And with voiced consonants: ぎゃ, じゃ, びゃ, ぴゃ...`,
    },
    {
      id: 'combo-examples',
      type: 'examples',
      title: 'Common Words with Combinations',
      content: 'These combination sounds appear in many common words:',
      examples: [
        {
          id: 'ex-kyou',
          chunks: [{ jp: 'きょう', romaji: 'kyou' }],
          english: 'today',
          fullRomaji: 'kyou',
        },
        {
          id: 'ex-ocha',
          chunks: [{ jp: 'おちゃ', romaji: 'ocha' }],
          english: 'tea',
          fullRomaji: 'ocha',
        },
        {
          id: 'ex-shashin',
          chunks: [{ jp: 'しゃしん', romaji: 'shashin' }],
          english: 'photo',
          fullRomaji: 'shashin',
        },
        {
          id: 'ex-ryokou',
          chunks: [{ jp: 'りょこう', romaji: 'ryokou' }],
          english: 'travel',
          fullRomaji: 'ryokou',
        },
      ],
    },
    {
      id: 'size-note',
      type: 'cultural-note',
      title: 'Big vs Small',
      content: `Make sure to distinguish between regular-sized and small characters!
- きや (ki-ya) = two syllables
- きゃ (kya) = one syllable
The small character indicates the sounds merge together.`,
    },
    {
      id: 'practice-combos',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of combination characters.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(comboHiragana, 'hiragana'),
  tags: ['hiragana', 'combinations', 'beginner'],
};

// ============================================================
// KATAKANA LESSON (Basics Overview)
// ============================================================

export const katakanaBasicsLesson: Lesson = {
  id: 'n5-katakana-basics',
  title: 'Katakana Basics',
  description: 'Introduction to Katakana - the script for foreign words',
  level: 'N5',
  category: 'kana',
  moduleId: 'n5-kana',
  order: 13,
  prerequisites: ['n5-hiragana-combos'],
  estimatedMinutes: 30,
  sections: [
    {
      id: 'intro-katakana',
      type: 'explanation',
      title: 'What is Katakana?',
      content: `Katakana (カタカナ) is the second Japanese phonetic script. It represents the SAME sounds as hiragana but is used for:

1. **Foreign loanwords**: コーヒー (koohii, coffee), テレビ (terebi, TV)
2. **Foreign names**: トム (Tomu, Tom), メアリー (Mearii, Mary)
3. **Scientific/technical terms**: ウイルス (uirusu, virus)
4. **Emphasis** (like italics in English)
5. **Onomatopoeia**: ワンワン (wan wan, dog bark)

Katakana has the same 46 basic characters plus dakuten and combos, but with angular strokes.`,
    },
    {
      id: 'kata-compare',
      type: 'explanation',
      title: 'Hiragana vs Katakana',
      content: `Each hiragana has a katakana equivalent with the same sound:

あ → ア (a)    い → イ (i)    う → ウ (u)    え → エ (e)    お → オ (o)
か → カ (ka)   き → キ (ki)   く → ク (ku)   け → ケ (ke)   こ → コ (ko)
さ → サ (sa)   し → シ (shi)  す → ス (su)   せ → セ (se)   そ → ソ (so)

Katakana characters are more angular while hiragana are more curved.`,
    },
    createKanaSection(
      basicKatakana.filter(k => k.row === 'a'),
      'Katakana Vowels',
      'Start with the vowels:'
    ),
    {
      id: 'kata-lookalikes',
      type: 'cultural-note',
      title: 'Tricky Look-alikes',
      content: `Watch out for these commonly confused katakana pairs:
- シ (shi) vs ツ (tsu): シ has horizontal strokes, ツ has vertical
- ソ (so) vs ン (n): Very similar - ソ leans right, ン leans left
- ク (ku) vs ケ (ke): ケ has an extra horizontal stroke

Practice these pairs extra carefully!`,
    },
    {
      id: 'kata-words',
      type: 'examples',
      title: 'Common Katakana Words',
      content: 'Practice reading these common loanwords:',
      examples: [
        {
          id: 'ex-kohi',
          chunks: [{ jp: 'コーヒー', romaji: 'koohii' }],
          english: 'coffee',
          fullRomaji: 'koohii',
        },
        {
          id: 'ex-terebi',
          chunks: [{ jp: 'テレビ', romaji: 'terebi' }],
          english: 'television',
          fullRomaji: 'terebi',
        },
        {
          id: 'ex-pan',
          chunks: [{ jp: 'パン', romaji: 'pan' }],
          english: 'bread (from Portuguese)',
          fullRomaji: 'pan',
        },
        {
          id: 'ex-konpyuuta',
          chunks: [{ jp: 'コンピューター', romaji: 'konpyuutaa' }],
          english: 'computer',
          fullRomaji: 'konpyuutaa',
        },
      ],
    },
    {
      id: 'practice-kata',
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your recognition of basic katakana.',
    },
  ],
  vocabulary: [],
  grammarPoints: [],
  practice: createKanaPractice(basicKatakana.filter(k => k.row === 'a' || k.row === 'k' || k.row === 's'), 'katakana'),
  tags: ['katakana', 'basics', 'beginner'],
};

// Export all kana lessons
export const kanaLessons = {
  'n5-hiragana-vowels': hiraganaVowelsLesson,
  'n5-hiragana-k-row': hiraganaKRowLesson,
  'n5-hiragana-s-row': hiraganaSRowLesson,
  'n5-hiragana-t-row': hiraganaTRowLesson,
  'n5-hiragana-n-row': hiraganaNRowLesson,
  'n5-hiragana-h-row': hiraganaHRowLesson,
  'n5-hiragana-m-row': hiraganaMRowLesson,
  'n5-hiragana-y-row': hiraganaYRowLesson,
  'n5-hiragana-r-row': hiraganaRRowLesson,
  'n5-hiragana-w-row': hiraganaWRowLesson,
  'n5-hiragana-dakuten': hiraganaDakutenLesson,
  'n5-hiragana-combos': hiraganaCombosLesson,
  'n5-katakana-basics': katakanaBasicsLesson,
};
