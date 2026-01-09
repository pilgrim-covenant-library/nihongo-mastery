/**
 * N5 Adverbs - Essential adverb vocabulary for JLPT N5
 *
 * Organized by type:
 * - Time adverbs
 * - Frequency adverbs
 * - Degree adverbs
 * - Manner adverbs
 */

import { VocabularyItem, JapaneseChunk, JapaneseSentence } from '@/types/content';

// Helper to create adverb items
function createAdverb(
  id: string,
  jp: string,
  romaji: string,
  meanings: string[],
  tags: string[],
  pitchAccent?: string,
  reading?: string,
  examples: JapaneseSentence[] = []
): VocabularyItem {
  return {
    id,
    word: { jp, romaji, gloss: meanings[0] } as JapaneseChunk,
    reading,
    meanings,
    partOfSpeech: 'adverb',
    level: 'N5',
    pitchAccent,
    examples,
    tags: ['n5', 'adverb', ...tags],
  };
}

// Time adverbs
export const timeAdverbs: VocabularyItem[] = [
  createAdverb('adv-ima', '今', 'ima', ['now'], ['time'], 'HL'),
  createAdverb('adv-mou', 'もう', 'mou', ['already', 'soon'], ['time'], 'HL'),
  createAdverb('adv-mada', 'まだ', 'mada', ['still', 'not yet'], ['time'], 'LH'),
  createAdverb('adv-sugu', 'すぐ', 'sugu', ['soon', 'immediately'], ['time'], 'LH'),
  createAdverb('adv-chotto', 'ちょっと', 'chotto', ['a little', 'a moment'], ['time', 'degree'], 'LHH'),
  createAdverb('adv-hajimete', '初めて', 'hajimete', ['for the first time'], ['time'], 'LHHH'),
  createAdverb('adv-saisho', '最初', 'saisho', ['first', 'beginning'], ['time'], 'LHHH'),
  createAdverb('adv-saigo', '最後', 'saigo', ['last', 'end'], ['time'], 'LHH'),
  createAdverb('adv-sakki', 'さっき', 'sakki', ['just now', 'a moment ago'], ['time'], 'LHH'),
];

// Frequency adverbs
export const frequencyAdverbs: VocabularyItem[] = [
  createAdverb('adv-itsumo', 'いつも', 'itsumo', ['always'], ['frequency'], 'LHH'),
  createAdverb('adv-yoku', 'よく', 'yoku', ['often', 'well'], ['frequency'], 'HL'),
  createAdverb('adv-tokidoki', '時々', 'tokidoki', ['sometimes'], ['frequency'], 'LHHH'),
  createAdverb('adv-tama-ni', 'たまに', 'tamani', ['occasionally', 'rarely'], ['frequency'], 'LHH'),
  createAdverb('adv-amari', 'あまり', 'amari', ['not very', 'not much'], ['frequency', 'degree'], 'LHH'),
  createAdverb('adv-zenzen', '全然', 'zenzen', ['not at all'], ['frequency'], 'LHHH'),
  createAdverb('adv-mata', 'また', 'mata', ['again', 'also'], ['frequency'], 'LH'),
];

// Degree adverbs
export const degreeAdverbs: VocabularyItem[] = [
  createAdverb('adv-totemo', 'とても', 'totemo', ['very', 'extremely'], ['degree'], 'LHH'),
  createAdverb('adv-taihen', '大変', 'taihen', ['very', 'greatly'], ['degree'], 'LHH'),
  createAdverb('adv-sukoshi', '少し', 'sukoshi', ['a little', 'a few'], ['degree'], 'LHH'),
  createAdverb('adv-motto', 'もっと', 'motto', ['more'], ['degree'], 'LHH'),
  createAdverb('adv-ichiban', '一番', 'ichiban', ['most', 'best', 'number one'], ['degree'], 'LHHH'),
  createAdverb('adv-zenbu', '全部', 'zenbu', ['all', 'everything'], ['degree'], 'LHH'),
  createAdverb('adv-daitai', 'だいたい', 'daitai', ['mostly', 'approximately'], ['degree'], 'LHHH'),
  createAdverb('adv-hontou', '本当', 'hontou', ['really', 'truly'], ['degree'], 'LHH'),
];

// Manner adverbs
export const mannerAdverbs: VocabularyItem[] = [
  createAdverb('adv-yukkuri', 'ゆっくり', 'yukkuri', ['slowly', 'leisurely'], ['manner'], 'LHHH'),
  createAdverb('adv-hayaku', '早く', 'hayaku', ['quickly', 'early'], ['manner'], 'LHH'),
  createAdverb('adv-issho-ni', '一緒に', 'isshoni', ['together'], ['manner'], 'LHHH'),
  createAdverb('adv-hitori-de', '一人で', 'hitoride', ['alone', 'by oneself'], ['manner'], 'LHHHH'),
  createAdverb('adv-jibun-de', '自分で', 'jibunde', ['by oneself'], ['manner'], 'LHHH'),
];

// Conjunctive/Connecting adverbs
export const connectingAdverbs: VocabularyItem[] = [
  createAdverb('adv-soshite', 'そして', 'soshite', ['and', 'then'], ['connecting'], 'LHH'),
  createAdverb('adv-demo', 'でも', 'demo', ['but', 'however'], ['connecting'], 'LH'),
  createAdverb('adv-dakara', 'だから', 'dakara', ['so', 'therefore'], ['connecting'], 'LHH'),
  createAdverb('adv-sorekara', 'それから', 'sorekara', ['and then', 'after that'], ['connecting'], 'LHHHH'),
];

// Question/Indefinite adverbs
export const questionAdverbs: VocabularyItem[] = [
  createAdverb('adv-doushite', 'どうして', 'doushite', ['why'], ['question'], 'LHHH'),
  createAdverb('adv-naze', 'なぜ', 'naze', ['why'], ['question'], 'LH'),
  createAdverb('adv-dou', 'どう', 'dou', ['how'], ['question'], 'HL'),
  createAdverb('adv-ikura', 'いくら', 'ikura', ['how much'], ['question'], 'LHH'),
  createAdverb('adv-itsu', 'いつ', 'itsu', ['when'], ['question'], 'LH'),
  createAdverb('adv-doko', 'どこ', 'doko', ['where'], ['question'], 'LH'),
];

// All adverbs combined
export const allN5Adverbs: VocabularyItem[] = [
  ...timeAdverbs,
  ...frequencyAdverbs,
  ...degreeAdverbs,
  ...mannerAdverbs,
  ...connectingAdverbs,
  ...questionAdverbs,
];

// Export by category for lesson organization
export const adverbsByCategory = {
  time: timeAdverbs,
  frequency: frequencyAdverbs,
  degree: degreeAdverbs,
  manner: mannerAdverbs,
  connecting: connectingAdverbs,
  question: questionAdverbs,
};

// Helper to get adverb by ID
export function getAdverbById(id: string): VocabularyItem | undefined {
  return allN5Adverbs.find((a) => a.id === id);
}
