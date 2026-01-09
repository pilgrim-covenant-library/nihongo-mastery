/**
 * Hiragana Content - Complete hiragana character set with mnemonics
 */

import { KanaCharacter } from '@/types/content';

// Basic hiragana (gojūon - 五十音)
export const basicHiragana: KanaCharacter[] = [
  // Vowels (あ row)
  { id: 'h-a', hiragana: 'あ', katakana: 'ア', romaji: 'a', row: 'a', column: 'a', type: 'basic', mnemonic: 'An Antenna on top' },
  { id: 'h-i', hiragana: 'い', katakana: 'イ', romaji: 'i', row: 'a', column: 'i', type: 'basic', mnemonic: 'Two eels swimming' },
  { id: 'h-u', hiragana: 'う', katakana: 'ウ', romaji: 'u', row: 'a', column: 'u', type: 'basic', mnemonic: 'Looks like う-nicorn horn' },
  { id: 'h-e', hiragana: 'え', katakana: 'エ', romaji: 'e', row: 'a', column: 'e', type: 'basic', mnemonic: 'An Energetic dancer' },
  { id: 'h-o', hiragana: 'お', katakana: 'オ', romaji: 'o', row: 'a', column: 'o', type: 'basic', mnemonic: 'A man with an O-shaped belly' },

  // K row (か row)
  { id: 'h-ka', hiragana: 'か', katakana: 'カ', romaji: 'ka', row: 'k', column: 'a', type: 'basic', mnemonic: 'A Kite flying' },
  { id: 'h-ki', hiragana: 'き', katakana: 'キ', romaji: 'ki', row: 'k', column: 'i', type: 'basic', mnemonic: 'A Key' },
  { id: 'h-ku', hiragana: 'く', katakana: 'ク', romaji: 'ku', row: 'k', column: 'u', type: 'basic', mnemonic: 'A bird\'s beaK' },
  { id: 'h-ke', hiragana: 'け', katakana: 'ケ', romaji: 'ke', row: 'k', column: 'e', type: 'basic', mnemonic: 'A Keg of beer' },
  { id: 'h-ko', hiragana: 'こ', katakana: 'コ', romaji: 'ko', row: 'k', column: 'o', type: 'basic', mnemonic: 'Two Coins stacked' },

  // S row (さ row)
  { id: 'h-sa', hiragana: 'さ', katakana: 'サ', romaji: 'sa', row: 's', column: 'a', type: 'basic', mnemonic: 'A Saddle on horse' },
  { id: 'h-shi', hiragana: 'し', katakana: 'シ', romaji: 'shi', row: 's', column: 'i', type: 'special', mnemonic: 'A fiSHing hook', lookAlikes: ['つ'] },
  { id: 'h-su', hiragana: 'す', katakana: 'ス', romaji: 'su', row: 's', column: 'u', type: 'basic', mnemonic: 'Swing on a Swing' },
  { id: 'h-se', hiragana: 'せ', katakana: 'セ', romaji: 'se', row: 's', column: 'e', type: 'basic', mnemonic: 'A mouth SAYing something' },
  { id: 'h-so', hiragana: 'そ', katakana: 'ソ', romaji: 'so', row: 's', column: 'o', type: 'basic', mnemonic: 'A SEWing needle' },

  // T row (た row)
  { id: 'h-ta', hiragana: 'た', katakana: 'タ', romaji: 'ta', row: 't', column: 'a', type: 'basic', mnemonic: 'A TAtami mat stand' },
  { id: 'h-chi', hiragana: 'ち', katakana: 'チ', romaji: 'chi', row: 't', column: 'i', type: 'special', mnemonic: 'A CHeerleader', lookAlikes: ['さ'] },
  { id: 'h-tsu', hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', row: 't', column: 'u', type: 'special', mnemonic: 'A TSUnami wave', lookAlikes: ['し'] },
  { id: 'h-te', hiragana: 'て', katakana: 'テ', romaji: 'te', row: 't', column: 'e', type: 'basic', mnemonic: 'A TElephone pole' },
  { id: 'h-to', hiragana: 'と', katakana: 'ト', romaji: 'to', row: 't', column: 'o', type: 'basic', mnemonic: 'A TOe with nail' },

  // N row (な row)
  { id: 'h-na', hiragana: 'な', katakana: 'ナ', romaji: 'na', row: 'n', column: 'a', type: 'basic', mnemonic: 'A NAughty knot' },
  { id: 'h-ni', hiragana: 'に', katakana: 'ニ', romaji: 'ni', row: 'n', column: 'i', type: 'basic', mnemonic: 'A KNEE bending' },
  { id: 'h-nu', hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', row: 'n', column: 'u', type: 'basic', mnemonic: 'NOOdles tangled' },
  { id: 'h-ne', hiragana: 'ね', katakana: 'ネ', romaji: 'ne', row: 'n', column: 'e', type: 'basic', mnemonic: 'A cat NEko sleeping' },
  { id: 'h-no', hiragana: 'の', katakana: 'ノ', romaji: 'no', row: 'n', column: 'o', type: 'basic', mnemonic: 'NO sign (circle with line)' },

  // H row (は row)
  { id: 'h-ha', hiragana: 'は', katakana: 'ハ', romaji: 'ha', row: 'h', column: 'a', type: 'basic', mnemonic: 'HA! laughing face' },
  { id: 'h-hi', hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', row: 'h', column: 'i', type: 'basic', mnemonic: 'HE is smiling' },
  { id: 'h-fu', hiragana: 'ふ', katakana: 'フ', romaji: 'fu', row: 'h', column: 'u', type: 'special', mnemonic: 'Mount FUji', lookAlikes: [] },
  { id: 'h-he', hiragana: 'へ', katakana: 'ヘ', romaji: 'he', row: 'h', column: 'e', type: 'basic', mnemonic: 'A HEadband' },
  { id: 'h-ho', hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', row: 'h', column: 'o', type: 'basic', mnemonic: 'HOly cross' },

  // M row (ま row)
  { id: 'h-ma', hiragana: 'ま', katakana: 'マ', romaji: 'ma', row: 'm', column: 'a', type: 'basic', mnemonic: 'MAma with child' },
  { id: 'h-mi', hiragana: 'み', katakana: 'ミ', romaji: 'mi', row: 'm', column: 'i', type: 'basic', mnemonic: 'Number 21 = ME' },
  { id: 'h-mu', hiragana: 'む', katakana: 'ム', romaji: 'mu', row: 'm', column: 'u', type: 'basic', mnemonic: 'A MOO-ing cow' },
  { id: 'h-me', hiragana: 'め', katakana: 'メ', romaji: 'me', row: 'm', column: 'e', type: 'basic', mnemonic: 'A MEssage written' },
  { id: 'h-mo', hiragana: 'も', katakana: 'モ', romaji: 'mo', row: 'm', column: 'o', type: 'basic', mnemonic: 'MORE fish hooks' },

  // Y row (や row)
  { id: 'h-ya', hiragana: 'や', katakana: 'ヤ', romaji: 'ya', row: 'y', column: 'a', type: 'basic', mnemonic: 'A YAk with horns' },
  { id: 'h-yu', hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', row: 'y', column: 'u', type: 'basic', mnemonic: 'A YOUnique fish' },
  { id: 'h-yo', hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', row: 'y', column: 'o', type: 'basic', mnemonic: 'A YOYo string' },

  // R row (ら row)
  { id: 'h-ra', hiragana: 'ら', katakana: 'ラ', romaji: 'ra', row: 'r', column: 'a', type: 'basic', mnemonic: 'A RAbbit ear' },
  { id: 'h-ri', hiragana: 'り', katakana: 'リ', romaji: 'ri', row: 'r', column: 'i', type: 'basic', mnemonic: 'A RIver flowing' },
  { id: 'h-ru', hiragana: 'る', katakana: 'ル', romaji: 'ru', row: 'r', column: 'u', type: 'basic', mnemonic: 'A LOOP-de-loop' },
  { id: 'h-re', hiragana: 'れ', katakana: 'レ', romaji: 're', row: 'r', column: 'e', type: 'basic', mnemonic: 'REach out hand' },
  { id: 'h-ro', hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', row: 'r', column: 'o', type: 'basic', mnemonic: 'A ROad sign' },

  // W row (わ row)
  { id: 'h-wa', hiragana: 'わ', katakana: 'ワ', romaji: 'wa', row: 'w', column: 'a', type: 'basic', mnemonic: 'A WAter splash' },
  { id: 'h-wo', hiragana: 'を', katakana: 'ヲ', romaji: 'wo', row: 'w', column: 'o', type: 'special', mnemonic: 'WO! surprised (object marker)', lookAlikes: [] },

  // N (ん)
  { id: 'h-n', hiragana: 'ん', katakana: 'ン', romaji: 'n', row: 'n', column: 'n', type: 'special', mnemonic: 'The eNd' },
];

// Dakuten (voiced sounds - 濁音)
export const dakutenHiragana: KanaCharacter[] = [
  // G row (が row)
  { id: 'h-ga', hiragana: 'が', katakana: 'ガ', romaji: 'ga', row: 'g', column: 'a', type: 'dakuten', mnemonic: 'か + voice = GA' },
  { id: 'h-gi', hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', row: 'g', column: 'i', type: 'dakuten', mnemonic: 'き + voice = GI' },
  { id: 'h-gu', hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', row: 'g', column: 'u', type: 'dakuten', mnemonic: 'く + voice = GU' },
  { id: 'h-ge', hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', row: 'g', column: 'e', type: 'dakuten', mnemonic: 'け + voice = GE' },
  { id: 'h-go', hiragana: 'ご', katakana: 'ゴ', romaji: 'go', row: 'g', column: 'o', type: 'dakuten', mnemonic: 'こ + voice = GO' },

  // Z row (ざ row)
  { id: 'h-za', hiragana: 'ざ', katakana: 'ザ', romaji: 'za', row: 'z', column: 'a', type: 'dakuten', mnemonic: 'さ + voice = ZA' },
  { id: 'h-ji', hiragana: 'じ', katakana: 'ジ', romaji: 'ji', row: 'z', column: 'i', type: 'dakuten', mnemonic: 'し + voice = JI' },
  { id: 'h-zu', hiragana: 'ず', katakana: 'ズ', romaji: 'zu', row: 'z', column: 'u', type: 'dakuten', mnemonic: 'す + voice = ZU' },
  { id: 'h-ze', hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', row: 'z', column: 'e', type: 'dakuten', mnemonic: 'せ + voice = ZE' },
  { id: 'h-zo', hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', row: 'z', column: 'o', type: 'dakuten', mnemonic: 'そ + voice = ZO' },

  // D row (だ row)
  { id: 'h-da', hiragana: 'だ', katakana: 'ダ', romaji: 'da', row: 'd', column: 'a', type: 'dakuten', mnemonic: 'た + voice = DA' },
  { id: 'h-di', hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', row: 'd', column: 'i', type: 'dakuten', mnemonic: 'ち + voice = JI (rare)' },
  { id: 'h-du', hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', row: 'd', column: 'u', type: 'dakuten', mnemonic: 'つ + voice = ZU (rare)' },
  { id: 'h-de', hiragana: 'で', katakana: 'デ', romaji: 'de', row: 'd', column: 'e', type: 'dakuten', mnemonic: 'て + voice = DE' },
  { id: 'h-do', hiragana: 'ど', katakana: 'ド', romaji: 'do', row: 'd', column: 'o', type: 'dakuten', mnemonic: 'と + voice = DO' },

  // B row (ば row)
  { id: 'h-ba', hiragana: 'ば', katakana: 'バ', romaji: 'ba', row: 'b', column: 'a', type: 'dakuten', mnemonic: 'は + voice = BA' },
  { id: 'h-bi', hiragana: 'び', katakana: 'ビ', romaji: 'bi', row: 'b', column: 'i', type: 'dakuten', mnemonic: 'ひ + voice = BI' },
  { id: 'h-bu', hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', row: 'b', column: 'u', type: 'dakuten', mnemonic: 'ふ + voice = BU' },
  { id: 'h-be', hiragana: 'べ', katakana: 'ベ', romaji: 'be', row: 'b', column: 'e', type: 'dakuten', mnemonic: 'へ + voice = BE' },
  { id: 'h-bo', hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', row: 'b', column: 'o', type: 'dakuten', mnemonic: 'ほ + voice = BO' },
];

// Handakuten (p sounds - 半濁音)
export const handakutenHiragana: KanaCharacter[] = [
  { id: 'h-pa', hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', row: 'p', column: 'a', type: 'handakuten', mnemonic: 'は + circle = PA' },
  { id: 'h-pi', hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', row: 'p', column: 'i', type: 'handakuten', mnemonic: 'ひ + circle = PI' },
  { id: 'h-pu', hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', row: 'p', column: 'u', type: 'handakuten', mnemonic: 'ふ + circle = PU' },
  { id: 'h-pe', hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', row: 'p', column: 'e', type: 'handakuten', mnemonic: 'へ + circle = PE' },
  { id: 'h-po', hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', row: 'p', column: 'o', type: 'handakuten', mnemonic: 'ほ + circle = PO' },
];

// Combination sounds (yōon - 拗音)
export const comboHiragana: KanaCharacter[] = [
  // K + y
  { id: 'h-kya', hiragana: 'きゃ', katakana: 'キャ', romaji: 'kya', row: 'ky', column: 'a', type: 'combo', mnemonic: 'き + small や' },
  { id: 'h-kyu', hiragana: 'きゅ', katakana: 'キュ', romaji: 'kyu', row: 'ky', column: 'u', type: 'combo', mnemonic: 'き + small ゆ' },
  { id: 'h-kyo', hiragana: 'きょ', katakana: 'キョ', romaji: 'kyo', row: 'ky', column: 'o', type: 'combo', mnemonic: 'き + small よ' },

  // Sh + y (しゃ)
  { id: 'h-sha', hiragana: 'しゃ', katakana: 'シャ', romaji: 'sha', row: 'sh', column: 'a', type: 'combo', mnemonic: 'し + small や' },
  { id: 'h-shu', hiragana: 'しゅ', katakana: 'シュ', romaji: 'shu', row: 'sh', column: 'u', type: 'combo', mnemonic: 'し + small ゆ' },
  { id: 'h-sho', hiragana: 'しょ', katakana: 'ショ', romaji: 'sho', row: 'sh', column: 'o', type: 'combo', mnemonic: 'し + small よ' },

  // Ch + y (ちゃ)
  { id: 'h-cha', hiragana: 'ちゃ', katakana: 'チャ', romaji: 'cha', row: 'ch', column: 'a', type: 'combo', mnemonic: 'ち + small や' },
  { id: 'h-chu', hiragana: 'ちゅ', katakana: 'チュ', romaji: 'chu', row: 'ch', column: 'u', type: 'combo', mnemonic: 'ち + small ゆ' },
  { id: 'h-cho', hiragana: 'ちょ', katakana: 'チョ', romaji: 'cho', row: 'ch', column: 'o', type: 'combo', mnemonic: 'ち + small よ' },

  // N + y (にゃ)
  { id: 'h-nya', hiragana: 'にゃ', katakana: 'ニャ', romaji: 'nya', row: 'ny', column: 'a', type: 'combo', mnemonic: 'に + small や' },
  { id: 'h-nyu', hiragana: 'にゅ', katakana: 'ニュ', romaji: 'nyu', row: 'ny', column: 'u', type: 'combo', mnemonic: 'に + small ゆ' },
  { id: 'h-nyo', hiragana: 'にょ', katakana: 'ニョ', romaji: 'nyo', row: 'ny', column: 'o', type: 'combo', mnemonic: 'に + small よ' },

  // H + y (ひゃ)
  { id: 'h-hya', hiragana: 'ひゃ', katakana: 'ヒャ', romaji: 'hya', row: 'hy', column: 'a', type: 'combo', mnemonic: 'ひ + small や' },
  { id: 'h-hyu', hiragana: 'ひゅ', katakana: 'ヒュ', romaji: 'hyu', row: 'hy', column: 'u', type: 'combo', mnemonic: 'ひ + small ゆ' },
  { id: 'h-hyo', hiragana: 'ひょ', katakana: 'ヒョ', romaji: 'hyo', row: 'hy', column: 'o', type: 'combo', mnemonic: 'ひ + small よ' },

  // M + y (みゃ)
  { id: 'h-mya', hiragana: 'みゃ', katakana: 'ミャ', romaji: 'mya', row: 'my', column: 'a', type: 'combo', mnemonic: 'み + small や' },
  { id: 'h-myu', hiragana: 'みゅ', katakana: 'ミュ', romaji: 'myu', row: 'my', column: 'u', type: 'combo', mnemonic: 'み + small ゆ' },
  { id: 'h-myo', hiragana: 'みょ', katakana: 'ミョ', romaji: 'myo', row: 'my', column: 'o', type: 'combo', mnemonic: 'み + small よ' },

  // R + y (りゃ)
  { id: 'h-rya', hiragana: 'りゃ', katakana: 'リャ', romaji: 'rya', row: 'ry', column: 'a', type: 'combo', mnemonic: 'り + small や' },
  { id: 'h-ryu', hiragana: 'りゅ', katakana: 'リュ', romaji: 'ryu', row: 'ry', column: 'u', type: 'combo', mnemonic: 'り + small ゆ' },
  { id: 'h-ryo', hiragana: 'りょ', katakana: 'リョ', romaji: 'ryo', row: 'ry', column: 'o', type: 'combo', mnemonic: 'り + small よ' },

  // G + y (ぎゃ)
  { id: 'h-gya', hiragana: 'ぎゃ', katakana: 'ギャ', romaji: 'gya', row: 'gy', column: 'a', type: 'combo', mnemonic: 'ぎ + small や' },
  { id: 'h-gyu', hiragana: 'ぎゅ', katakana: 'ギュ', romaji: 'gyu', row: 'gy', column: 'u', type: 'combo', mnemonic: 'ぎ + small ゆ' },
  { id: 'h-gyo', hiragana: 'ぎょ', katakana: 'ギョ', romaji: 'gyo', row: 'gy', column: 'o', type: 'combo', mnemonic: 'ぎ + small よ' },

  // J + y (じゃ)
  { id: 'h-ja', hiragana: 'じゃ', katakana: 'ジャ', romaji: 'ja', row: 'j', column: 'a', type: 'combo', mnemonic: 'じ + small や' },
  { id: 'h-ju', hiragana: 'じゅ', katakana: 'ジュ', romaji: 'ju', row: 'j', column: 'u', type: 'combo', mnemonic: 'じ + small ゆ' },
  { id: 'h-jo', hiragana: 'じょ', katakana: 'ジョ', romaji: 'jo', row: 'j', column: 'o', type: 'combo', mnemonic: 'じ + small よ' },

  // B + y (びゃ)
  { id: 'h-bya', hiragana: 'びゃ', katakana: 'ビャ', romaji: 'bya', row: 'by', column: 'a', type: 'combo', mnemonic: 'び + small や' },
  { id: 'h-byu', hiragana: 'びゅ', katakana: 'ビュ', romaji: 'byu', row: 'by', column: 'u', type: 'combo', mnemonic: 'び + small ゆ' },
  { id: 'h-byo', hiragana: 'びょ', katakana: 'ビョ', romaji: 'byo', row: 'by', column: 'o', type: 'combo', mnemonic: 'び + small よ' },

  // P + y (ぴゃ)
  { id: 'h-pya', hiragana: 'ぴゃ', katakana: 'ピャ', romaji: 'pya', row: 'py', column: 'a', type: 'combo', mnemonic: 'ぴ + small や' },
  { id: 'h-pyu', hiragana: 'ぴゅ', katakana: 'ピュ', romaji: 'pyu', row: 'py', column: 'u', type: 'combo', mnemonic: 'ぴ + small ゆ' },
  { id: 'h-pyo', hiragana: 'ぴょ', katakana: 'ピョ', romaji: 'pyo', row: 'py', column: 'o', type: 'combo', mnemonic: 'ぴ + small よ' },
];

// All hiragana combined
export const allHiragana: KanaCharacter[] = [
  ...basicHiragana,
  ...dakutenHiragana,
  ...handakutenHiragana,
  ...comboHiragana,
];

// Helper to get hiragana by romaji
export function getHiraganaByRomaji(romaji: string): KanaCharacter | undefined {
  return allHiragana.find((k) => k.romaji === romaji);
}

// Helper to get hiragana by character
export function getHiraganaByChar(char: string): KanaCharacter | undefined {
  return allHiragana.find((k) => k.hiragana === char);
}
