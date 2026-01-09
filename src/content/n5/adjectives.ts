/**
 * N5 Adjectives - Essential adjective vocabulary for JLPT N5
 *
 * Organized by type:
 * - i-adjectives (い形容詞) - conjugate by changing い
 * - na-adjectives (な形容詞) - use な when modifying nouns
 */

import { VocabularyItem, JapaneseChunk, JapaneseSentence } from '@/types/content';

// Helper to create adjective items
function createAdj(
  id: string,
  jp: string,
  romaji: string,
  meanings: string[],
  type: 'i-adjective' | 'na-adjective',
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
    partOfSpeech: type,
    level: 'N5',
    pitchAccent,
    examples,
    tags: ['n5', 'adjective', type, ...tags],
  };
}

// i-adjectives (い形容詞)
export const iAdjectives: VocabularyItem[] = [
  // Size/Quantity
  createAdj('adj-ookii', '大きい', 'ookii', ['big', 'large'], 'i-adjective', ['size'], 'LHHH'),
  createAdj('adj-chiisai', '小さい', 'chiisai', ['small', 'little'], 'i-adjective', ['size'], 'LHHH'),
  createAdj('adj-nagai', '長い', 'nagai', ['long'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-mijikai', '短い', 'mijikai', ['short'], 'i-adjective', ['size'], 'LHHH'),
  createAdj('adj-takai', '高い', 'takai', ['tall', 'high', 'expensive'], 'i-adjective', ['size', 'price'], 'LHH'),
  createAdj('adj-hikui', '低い', 'hikui', ['low', 'short (height)'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-hiroi', '広い', 'hiroi', ['wide', 'spacious'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-semai', '狭い', 'semai', ['narrow', 'cramped'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-omoi', '重い', 'omoi', ['heavy'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-karui', '軽い', 'karui', ['light (weight)'], 'i-adjective', ['size'], 'LHH'),
  createAdj('adj-ooi', '多い', 'ooi', ['many', 'much'], 'i-adjective', ['quantity'], 'LHH'),
  createAdj('adj-sukunai', '少ない', 'sukunai', ['few', 'little'], 'i-adjective', ['quantity'], 'LHHH'),

  // Quality/Condition
  createAdj('adj-ii', 'いい', 'ii', ['good'], 'i-adjective', ['quality'], 'HL'),
  createAdj('adj-warui', '悪い', 'warui', ['bad'], 'i-adjective', ['quality'], 'LHH'),
  createAdj('adj-atarashii', '新しい', 'atarashii', ['new'], 'i-adjective', ['quality'], 'LHHHH'),
  createAdj('adj-furui', '古い', 'furui', ['old (things)'], 'i-adjective', ['quality'], 'LHH'),
  createAdj('adj-muzukashii', '難しい', 'muzukashii', ['difficult'], 'i-adjective', ['quality'], 'LHHHH'),
  createAdj('adj-yasashii', '易しい', 'yasashii', ['easy'], 'i-adjective', ['quality'], 'LHHH'),
  createAdj('adj-hayai', '速い', 'hayai', ['fast'], 'i-adjective', ['quality'], 'LHH'),
  createAdj('adj-osoi', '遅い', 'osoi', ['slow', 'late'], 'i-adjective', ['quality'], 'LHH'),
  createAdj('adj-tsuyoi', '強い', 'tsuyoi', ['strong'], 'i-adjective', ['quality'], 'LHH'),
  createAdj('adj-yowai', '弱い', 'yowai', ['weak'], 'i-adjective', ['quality'], 'LHH'),

  // Colors
  createAdj('adj-shiroi', '白い', 'shiroi', ['white'], 'i-adjective', ['color'], 'LHH'),
  createAdj('adj-kuroi', '黒い', 'kuroi', ['black'], 'i-adjective', ['color'], 'LHH'),
  createAdj('adj-akai', '赤い', 'akai', ['red'], 'i-adjective', ['color'], 'LHH'),
  createAdj('adj-aoi', '青い', 'aoi', ['blue', 'green'], 'i-adjective', ['color'], 'LHH'),
  createAdj('adj-kiiroi', '黄色い', 'kiiroi', ['yellow'], 'i-adjective', ['color'], 'LHHH'),

  // Temperature/Weather
  createAdj('adj-atsui', '暑い', 'atsui', ['hot (weather)'], 'i-adjective', ['temperature'], 'LHH'),
  createAdj('adj-samui', '寒い', 'samui', ['cold (weather)'], 'i-adjective', ['temperature'], 'LHH'),
  createAdj('adj-atsui-obj', '熱い', 'atsui', ['hot (object)'], 'i-adjective', ['temperature'], 'LHH'),
  createAdj('adj-tsumetai', '冷たい', 'tsumetai', ['cold (object)'], 'i-adjective', ['temperature'], 'LHHH'),
  createAdj('adj-suzushii', '涼しい', 'suzushii', ['cool', 'refreshing'], 'i-adjective', ['temperature'], 'LHHH'),
  createAdj('adj-atatakai', '暖かい', 'atatakai', ['warm'], 'i-adjective', ['temperature'], 'LHHHH'),

  // Feelings/Emotions
  createAdj('adj-tanoshii', '楽しい', 'tanoshii', ['fun', 'enjoyable'], 'i-adjective', ['feeling'], 'LHHH'),
  createAdj('adj-ureshii', '嬉しい', 'ureshii', ['happy', 'glad'], 'i-adjective', ['feeling'], 'LHHH'),
  createAdj('adj-kanashii', '悲しい', 'kanashii', ['sad'], 'i-adjective', ['feeling'], 'LHHH'),
  createAdj('adj-sabishii', '寂しい', 'sabishii', ['lonely'], 'i-adjective', ['feeling'], 'LHHH'),
  createAdj('adj-kowai', '怖い', 'kowai', ['scary', 'frightening'], 'i-adjective', ['feeling'], 'LHH'),
  createAdj('adj-isogashii', '忙しい', 'isogashii', ['busy'], 'i-adjective', ['feeling'], 'LHHHH'),

  // Taste
  createAdj('adj-oishii', 'おいしい', 'oishii', ['delicious'], 'i-adjective', ['taste'], 'LHHH'),
  createAdj('adj-mazui', 'まずい', 'mazui', ['bad tasting'], 'i-adjective', ['taste'], 'LHH'),
  createAdj('adj-amai', '甘い', 'amai', ['sweet'], 'i-adjective', ['taste'], 'LHH'),
  createAdj('adj-karai', '辛い', 'karai', ['spicy', 'salty'], 'i-adjective', ['taste'], 'LHH'),
  createAdj('adj-suppai', '酸っぱい', 'suppai', ['sour'], 'i-adjective', ['taste'], 'LHH'),
  createAdj('adj-nigai', '苦い', 'nigai', ['bitter'], 'i-adjective', ['taste'], 'LHH'),

  // Price
  createAdj('adj-yasui', '安い', 'yasui', ['cheap', 'inexpensive'], 'i-adjective', ['price'], 'LHH'),

  // Other
  createAdj('adj-chikai', '近い', 'chikai', ['near', 'close'], 'i-adjective', ['distance'], 'LHH'),
  createAdj('adj-tooi', '遠い', 'tooi', ['far', 'distant'], 'i-adjective', ['distance'], 'LHH'),
  createAdj('adj-wakai', '若い', 'wakai', ['young'], 'i-adjective', ['age'], 'LHH'),
  createAdj('adj-akarui', '明るい', 'akarui', ['bright', 'cheerful'], 'i-adjective', ['light'], 'LHHH'),
  createAdj('adj-kurai', '暗い', 'kurai', ['dark'], 'i-adjective', ['light'], 'LHH'),
];

// na-adjectives (な形容詞)
export const naAdjectives: VocabularyItem[] = [
  createAdj('adj-genki', '元気', 'genki', ['healthy', 'energetic'], 'na-adjective', ['condition'], 'LHH'),
  createAdj('adj-byouki', '病気', 'byouki', ['sick', 'ill'], 'na-adjective', ['condition'], 'LHH'),
  createAdj('adj-jouzu', '上手', 'jouzu', ['skillful', 'good at'], 'na-adjective', ['skill'], 'LHH'),
  createAdj('adj-heta', '下手', 'heta', ['unskillful', 'bad at'], 'na-adjective', ['skill'], 'LH'),
  createAdj('adj-yuumei', '有名', 'yuumei', ['famous'], 'na-adjective', ['quality'], 'LHHH'),
  createAdj('adj-shizuka', '静か', 'shizuka', ['quiet', 'peaceful'], 'na-adjective', ['quality'], 'LHH'),
  createAdj('adj-nigiyaka', '賑やか', 'nigiyaka', ['lively', 'bustling'], 'na-adjective', ['quality'], 'LHHHH'),
  createAdj('adj-kirei', '綺麗', 'kirei', ['beautiful', 'clean'], 'na-adjective', ['quality'], 'LHH'),
  createAdj('adj-benri', '便利', 'benri', ['convenient'], 'na-adjective', ['quality'], 'LHH'),
  createAdj('adj-fuben', '不便', 'fuben', ['inconvenient'], 'na-adjective', ['quality'], 'LHH'),
  createAdj('adj-shinsetsu', '親切', 'shinsetsu', ['kind', 'friendly'], 'na-adjective', ['personality'], 'LHHH'),
  createAdj('adj-taisetsu', '大切', 'taisetsu', ['important', 'precious'], 'na-adjective', ['value'], 'LHHH'),
  createAdj('adj-suki', '好き', 'suki', ['like', 'fond of'], 'na-adjective', ['preference'], 'LH'),
  createAdj('adj-kirai', '嫌い', 'kirai', ['dislike', 'hate'], 'na-adjective', ['preference'], 'LHH'),
  createAdj('adj-hima', '暇', 'hima', ['free (time)', 'not busy'], 'na-adjective', ['time'], 'LH'),
  createAdj('adj-taihen', '大変', 'taihen', ['difficult', 'hard', 'very'], 'na-adjective', ['quality'], 'LHH'),
  createAdj('adj-kantan', '簡単', 'kantan', ['simple', 'easy'], 'na-adjective', ['quality'], 'LHHH'),
  createAdj('adj-tokubetsu', '特別', 'tokubetsu', ['special'], 'na-adjective', ['quality'], 'LHHHH'),
  createAdj('adj-dame', 'だめ', 'dame', ['no good', 'useless'], 'na-adjective', ['quality'], 'LH'),
  createAdj('adj-iroiro', 'いろいろ', 'iroiro', ['various', 'many kinds'], 'na-adjective', ['quantity'], 'LHHH'),
];

// All adjectives combined
export const allN5Adjectives: VocabularyItem[] = [
  ...iAdjectives,
  ...naAdjectives,
];

// Export by type for lesson organization
export const adjectivesByType = {
  iAdjectives,
  naAdjectives,
};

// Helper to get adjective by ID
export function getAdjectiveById(id: string): VocabularyItem | undefined {
  return allN5Adjectives.find((a) => a.id === id);
}

// i-adjective conjugation helper (for reference/teaching)
export const iAdjectiveConjugations = {
  present: {
    affirmative: '～い',
    negative: '～くない',
  },
  past: {
    affirmative: '～かった',
    negative: '～くなかった',
  },
  teForm: '～くて',
  adverb: '～く',
};

// na-adjective conjugation helper (for reference/teaching)
export const naAdjectiveConjugations = {
  present: {
    affirmative: '～だ / ～です',
    negative: '～じゃない / ～ではありません',
  },
  past: {
    affirmative: '～だった / ～でした',
    negative: '～じゃなかった / ～ではありませんでした',
  },
  teForm: '～で',
  adverb: '～に',
  nounModifier: '～な',
};
