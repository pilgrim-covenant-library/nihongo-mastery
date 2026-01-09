/**
 * N5 Content Index - Exports all N5 curriculum content
 */

export * from './particles';
export * from './phrases';
export * from './verbs';
export * from './kanji';
export * from './nouns';
export * from './adjectives';
export * from './adverbs';
export * from './grammar';

import { Module, LevelCurriculum } from '@/types/content';
import { coreParticles } from './particles';
import { survivalPhrasesLesson } from './phrases';
import { basicVerbs, politeVerbForms, negativePoliteForm, pastPoliteForm } from './verbs';
import { n5Kanji, kanjiByCategory } from './kanji';
import { allN5Nouns } from './nouns';
import { allN5Adjectives } from './adjectives';
import { allN5Adverbs } from './adverbs';
import { allN5Grammar as grammarContent } from './grammar';

// N5 Modules
export const n5Modules: Module[] = [
  {
    id: 'n5-kana',
    title: 'Hiragana & Katakana',
    description: 'Master the Japanese writing systems',
    level: 'N5',
    order: 1,
    lessonIds: [
      'n5-hiragana-vowels',
      'n5-hiragana-k-row',
      'n5-hiragana-s-row',
      'n5-hiragana-t-row',
      'n5-hiragana-n-row',
      'n5-hiragana-h-row',
      'n5-hiragana-m-row',
      'n5-hiragana-y-row',
      'n5-hiragana-r-row',
      'n5-hiragana-w-row',
      'n5-hiragana-dakuten',
      'n5-hiragana-combos',
      'n5-katakana-basics',
    ],
    estimatedMinutes: 180,
    icon: 'text',
    color: 'rose',
  },
  {
    id: 'n5-basics',
    title: 'Survival Japanese',
    description: 'Essential phrases and basic sentence patterns',
    level: 'N5',
    order: 2,
    lessonIds: [
      'n5-survival-phrases',
      'n5-self-intro',
      'n5-numbers-1-100',
      'n5-time-expressions',
    ],
    estimatedMinutes: 120,
    icon: 'message-circle',
    color: 'blue',
  },
  {
    id: 'n5-particles',
    title: 'Core Particles',
    description: 'は vs が, を, に, で - the building blocks',
    level: 'N5',
    order: 3,
    lessonIds: [
      'n5-particle-wa',
      'n5-particle-ga',
      'n5-particle-wo',
      'n5-particle-ni',
      'n5-particle-de',
      'n5-particle-comparison',
    ],
    estimatedMinutes: 150,
    icon: 'puzzle',
    color: 'purple',
  },
  {
    id: 'n5-verbs',
    title: 'Polite Verb Forms',
    description: 'です/ます conjugation system',
    level: 'N5',
    order: 4,
    lessonIds: [
      'n5-desu-intro',
      'n5-masu-form',
      'n5-masen-form',
      'n5-mashita-form',
      'n5-verb-groups',
      'n5-movement-verbs',
    ],
    estimatedMinutes: 180,
    icon: 'activity',
    color: 'green',
  },
  {
    id: 'n5-questions',
    title: 'Questions & Answers',
    description: 'Question words and patterns',
    level: 'N5',
    order: 5,
    lessonIds: [
      'n5-ka-particle',
      'n5-question-words',
      'n5-yes-no',
    ],
    estimatedMinutes: 90,
    icon: 'help-circle',
    color: 'yellow',
  },
  {
    id: 'n5-adjectives',
    title: 'Basic Adjectives',
    description: 'い-adjectives and な-adjectives introduction',
    level: 'N5',
    order: 6,
    lessonIds: [
      'n5-i-adjectives',
      'n5-na-adjectives',
      'n5-adj-negation',
      'n5-adj-past',
    ],
    estimatedMinutes: 120,
    icon: 'star',
    color: 'orange',
  },
  {
    id: 'n5-locations',
    title: 'Locations & Directions',
    description: 'Describing positions and giving directions',
    level: 'N5',
    order: 7,
    lessonIds: [
      'n5-location-words',
      'n5-aru-iru',
      'n5-directions',
    ],
    estimatedMinutes: 90,
    icon: 'map-pin',
    color: 'teal',
  },
  {
    id: 'n5-kanji',
    title: 'Essential Kanji',
    description: 'Learn the 103 kanji required for N5',
    level: 'N5',
    order: 8,
    lessonIds: [
      'n5-kanji-numbers',
      'n5-kanji-time',
      'n5-kanji-people',
      'n5-kanji-size',
      'n5-kanji-places',
      'n5-kanji-actions',
    ],
    estimatedMinutes: 300,
    icon: 'type',
    color: 'indigo',
  },
];

// N5 Curriculum Summary
export const n5Curriculum: LevelCurriculum = {
  level: 'N5',
  title: 'JLPT N5 - Beginner',
  description: 'Foundation level: hiragana, katakana, basic grammar, ~800 vocabulary, ~100 kanji',
  modules: n5Modules,
  vocabularyCount: 800,
  kanjiCount: 100,
  grammarCount: 45,
};

// All N5 vocabulary (aggregated from all sources)
export const allN5Vocabulary = [
  ...basicVerbs,
  ...allN5Nouns,
  ...allN5Adjectives,
  ...allN5Adverbs,
];

// All N5 grammar points (aggregated from verbs.ts and grammar.ts)
export const allN5GrammarPoints = [
  politeVerbForms,
  negativePoliteForm,
  pastPoliteForm,
  ...grammarContent,
];

// All N5 kanji (re-export with curriculum context)
export const allN5KanjiContent = n5Kanji;
export const n5KanjiByCategory = kanjiByCategory;

// Content counts for curriculum display
export const n5ContentCounts = {
  vocabulary: allN5Vocabulary.length,
  grammar: allN5GrammarPoints.length,
  kanji: n5Kanji.length,
  particles: coreParticles.length,
};
