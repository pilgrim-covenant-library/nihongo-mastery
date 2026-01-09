/**
 * Katakana Content - Complete katakana character set with mnemonics
 *
 * Katakana is used for:
 * - Foreign/borrowed words (コーヒー coffee, テレビ TV)
 * - Onomatopoeia (ドキドキ heartbeat)
 * - Emphasis (like italics in English)
 * - Scientific/technical terms
 * - Company/product names
 */

import { KanaCharacter } from '@/types/content';

// Basic katakana (gojūon - 五十音)
export const basicKatakana: KanaCharacter[] = [
  // Vowels (ア row)
  { id: 'k-a', hiragana: 'あ', katakana: 'ア', romaji: 'a', row: 'a', column: 'a', type: 'basic', mnemonic: 'An Arrow pointing left' },
  { id: 'k-i', hiragana: 'い', katakana: 'イ', romaji: 'i', row: 'a', column: 'i', type: 'basic', mnemonic: 'An Eagle\'s beak' },
  { id: 'k-u', hiragana: 'う', katakana: 'ウ', romaji: 'u', row: 'a', column: 'u', type: 'basic', mnemonic: 'Looks like a U-turn sign' },
  { id: 'k-e', hiragana: 'え', katakana: 'エ', romaji: 'e', row: 'a', column: 'e', type: 'basic', mnemonic: 'An Elevator going up and down' },
  { id: 'k-o', hiragana: 'お', katakana: 'オ', romaji: 'o', row: 'a', column: 'o', type: 'basic', mnemonic: 'An Opera singer with arm raised' },

  // K row (カ row)
  { id: 'k-ka', hiragana: 'か', katakana: 'カ', romaji: 'ka', row: 'k', column: 'a', type: 'basic', mnemonic: 'A Knife cutting' },
  { id: 'k-ki', hiragana: 'き', katakana: 'キ', romaji: 'ki', row: 'k', column: 'i', type: 'basic', mnemonic: 'A KEY shape' },
  { id: 'k-ku', hiragana: 'く', katakana: 'ク', romaji: 'ku', row: 'k', column: 'u', type: 'basic', mnemonic: 'A Cuckoo bird\'s head' },
  { id: 'k-ke', hiragana: 'け', katakana: 'ケ', romaji: 'ke', row: 'k', column: 'e', type: 'basic', mnemonic: 'The letter K sideways' },
  { id: 'k-ko', hiragana: 'こ', katakana: 'コ', romaji: 'ko', row: 'k', column: 'o', type: 'basic', mnemonic: 'A COrner of a box' },

  // S row (サ row)
  { id: 'k-sa', hiragana: 'さ', katakana: 'サ', romaji: 'sa', row: 's', column: 'a', type: 'basic', mnemonic: 'A SAmuraj with two swords' },
  { id: 'k-shi', hiragana: 'し', katakana: 'シ', romaji: 'shi', row: 's', column: 'i', type: 'special', mnemonic: 'A SHE is smiling :)', lookAlikes: ['ツ', 'ソ', 'ン'] },
  { id: 'k-su', hiragana: 'す', katakana: 'ス', romaji: 'su', row: 's', column: 'u', type: 'basic', mnemonic: 'A SUper slide' },
  { id: 'k-se', hiragana: 'せ', katakana: 'セ', romaji: 'se', row: 's', column: 'e', type: 'basic', mnemonic: 'A croSS SEction' },
  { id: 'k-so', hiragana: 'そ', katakana: 'ソ', romaji: 'so', row: 's', column: 'o', type: 'special', mnemonic: 'SOda straw (lines go down-right)', lookAlikes: ['ン', 'シ', 'ツ'] },

  // T row (タ row)
  { id: 'k-ta', hiragana: 'た', katakana: 'タ', romaji: 'ta', row: 't', column: 'a', type: 'basic', mnemonic: 'A TAtami mat folded' },
  { id: 'k-chi', hiragana: 'ち', katakana: 'チ', romaji: 'chi', row: 't', column: 'i', type: 'basic', mnemonic: 'A CHEerleader doing splits' },
  { id: 'k-tsu', hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', row: 't', column: 'u', type: 'special', mnemonic: 'TSUnami - three splashes (lines go up)', lookAlikes: ['シ', 'ソ', 'ン'] },
  { id: 'k-te', hiragana: 'て', katakana: 'テ', romaji: 'te', row: 't', column: 'e', type: 'basic', mnemonic: 'A TElephone pole with wires' },
  { id: 'k-to', hiragana: 'と', katakana: 'ト', romaji: 'to', row: 't', column: 'o', type: 'basic', mnemonic: 'A TOtem pole' },

  // N row (ナ row)
  { id: 'k-na', hiragana: 'な', katakana: 'ナ', romaji: 'na', row: 'n', column: 'a', type: 'basic', mnemonic: 'A kNife (NA-ifu in Japanese)' },
  { id: 'k-ni', hiragana: 'に', katakana: 'ニ', romaji: 'ni', row: 'n', column: 'i', type: 'basic', mnemonic: 'A KNEE = two lines' },
  { id: 'k-nu', hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', row: 'n', column: 'u', type: 'basic', mnemonic: 'NOOdles sliding down' },
  { id: 'k-ne', hiragana: 'ね', katakana: 'ネ', romaji: 'ne', row: 'n', column: 'e', type: 'basic', mnemonic: 'A NET for catching' },
  { id: 'k-no', hiragana: 'の', katakana: 'ノ', romaji: 'no', row: 'n', column: 'o', type: 'basic', mnemonic: 'A NOse in profile (single stroke)' },

  // H row (ハ row)
  { id: 'k-ha', hiragana: 'は', katakana: 'ハ', romaji: 'ha', row: 'h', column: 'a', type: 'basic', mnemonic: 'HA! Two legs dancing' },
  { id: 'k-hi', hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', row: 'h', column: 'i', type: 'basic', mnemonic: 'HE is standing tall' },
  { id: 'k-fu', hiragana: 'ふ', katakana: 'フ', romaji: 'fu', row: 'h', column: 'u', type: 'basic', mnemonic: 'A FOOt stepping' },
  { id: 'k-he', hiragana: 'へ', katakana: 'ヘ', romaji: 'he', row: 'h', column: 'e', type: 'basic', mnemonic: 'Same as hiragana - a HEadband (mountain shape)' },
  { id: 'k-ho', hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', row: 'h', column: 'o', type: 'basic', mnemonic: 'A HOly cross with extra line' },

  // M row (マ row)
  { id: 'k-ma', hiragana: 'ま', katakana: 'マ', romaji: 'ma', row: 'm', column: 'a', type: 'basic', mnemonic: 'A MAnta ray swimming' },
  { id: 'k-mi', hiragana: 'み', katakana: 'ミ', romaji: 'mi', row: 'm', column: 'i', type: 'basic', mnemonic: 'Three lines = ME (three is san, sounds like 3 fingers)' },
  { id: 'k-mu', hiragana: 'む', katakana: 'ム', romaji: 'mu', row: 'm', column: 'u', type: 'basic', mnemonic: 'A MOO-ing cow\'s head' },
  { id: 'k-me', hiragana: 'め', katakana: 'メ', romaji: 'me', row: 'm', column: 'e', type: 'basic', mnemonic: 'An X marks MEmory spot' },
  { id: 'k-mo', hiragana: 'も', katakana: 'モ', romaji: 'mo', row: 'm', column: 'o', type: 'basic', mnemonic: 'MORE lines than other katakana' },

  // Y row (ヤ row)
  { id: 'k-ya', hiragana: 'や', katakana: 'ヤ', romaji: 'ya', row: 'y', column: 'a', type: 'basic', mnemonic: 'A YAcht sail' },
  { id: 'k-yu', hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', row: 'y', column: 'u', type: 'basic', mnemonic: 'A YOUnique shape' },
  { id: 'k-yo', hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', row: 'y', column: 'o', type: 'basic', mnemonic: 'A YOga pose - three horizontal lines' },

  // R row (ラ row)
  { id: 'k-ra', hiragana: 'ら', katakana: 'ラ', romaji: 'ra', row: 'r', column: 'a', type: 'basic', mnemonic: 'A RAbbit ear pointing up' },
  { id: 'k-ri', hiragana: 'り', katakana: 'リ', romaji: 'ri', row: 'r', column: 'i', type: 'basic', mnemonic: 'A RIver with two streams' },
  { id: 'k-ru', hiragana: 'る', katakana: 'ル', romaji: 'ru', row: 'r', column: 'u', type: 'basic', mnemonic: 'A RUler with feet' },
  { id: 'k-re', hiragana: 'れ', katakana: 'レ', romaji: 're', row: 'r', column: 'e', type: 'basic', mnemonic: 'A REd checkmark (レ = check in Japan)' },
  { id: 'k-ro', hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', row: 'r', column: 'o', type: 'basic', mnemonic: 'A RObot\'s square mouth' },

  // W row (ワ row)
  { id: 'k-wa', hiragana: 'わ', katakana: 'ワ', romaji: 'wa', row: 'w', column: 'a', type: 'basic', mnemonic: 'WAter in a cup' },
  { id: 'k-wo', hiragana: 'を', katakana: 'ヲ', romaji: 'wo', row: 'w', column: 'o', type: 'special', mnemonic: 'WO-ah! Surprised (object marker, rarely used in katakana)', lookAlikes: [] },

  // N (ン)
  { id: 'k-n', hiragana: 'ん', katakana: 'ン', romaji: 'n', row: 'n', column: 'n', type: 'special', mnemonic: 'The eNd - stroke goes down-left (opposite of ソ)', lookAlikes: ['ソ', 'シ', 'ツ'] },
];

// Dakuten (voiced sounds - 濁音)
export const dakutenKatakana: KanaCharacter[] = [
  // G row (ガ row)
  { id: 'k-ga', hiragana: 'が', katakana: 'ガ', romaji: 'ga', row: 'g', column: 'a', type: 'dakuten', mnemonic: 'カ + dakuten = GA' },
  { id: 'k-gi', hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', row: 'g', column: 'i', type: 'dakuten', mnemonic: 'キ + dakuten = GI' },
  { id: 'k-gu', hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', row: 'g', column: 'u', type: 'dakuten', mnemonic: 'ク + dakuten = GU' },
  { id: 'k-ge', hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', row: 'g', column: 'e', type: 'dakuten', mnemonic: 'ケ + dakuten = GE' },
  { id: 'k-go', hiragana: 'ご', katakana: 'ゴ', romaji: 'go', row: 'g', column: 'o', type: 'dakuten', mnemonic: 'コ + dakuten = GO' },

  // Z row (ザ row)
  { id: 'k-za', hiragana: 'ざ', katakana: 'ザ', romaji: 'za', row: 'z', column: 'a', type: 'dakuten', mnemonic: 'サ + dakuten = ZA' },
  { id: 'k-ji', hiragana: 'じ', katakana: 'ジ', romaji: 'ji', row: 'z', column: 'i', type: 'dakuten', mnemonic: 'シ + dakuten = JI' },
  { id: 'k-zu', hiragana: 'ず', katakana: 'ズ', romaji: 'zu', row: 'z', column: 'u', type: 'dakuten', mnemonic: 'ス + dakuten = ZU' },
  { id: 'k-ze', hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', row: 'z', column: 'e', type: 'dakuten', mnemonic: 'セ + dakuten = ZE' },
  { id: 'k-zo', hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', row: 'z', column: 'o', type: 'dakuten', mnemonic: 'ソ + dakuten = ZO' },

  // D row (ダ row)
  { id: 'k-da', hiragana: 'だ', katakana: 'ダ', romaji: 'da', row: 'd', column: 'a', type: 'dakuten', mnemonic: 'タ + dakuten = DA' },
  { id: 'k-di', hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', row: 'd', column: 'i', type: 'dakuten', mnemonic: 'チ + dakuten = JI (rare, use ジ)' },
  { id: 'k-du', hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', row: 'd', column: 'u', type: 'dakuten', mnemonic: 'ツ + dakuten = ZU (rare, use ズ)' },
  { id: 'k-de', hiragana: 'で', katakana: 'デ', romaji: 'de', row: 'd', column: 'e', type: 'dakuten', mnemonic: 'テ + dakuten = DE' },
  { id: 'k-do', hiragana: 'ど', katakana: 'ド', romaji: 'do', row: 'd', column: 'o', type: 'dakuten', mnemonic: 'ト + dakuten = DO' },

  // B row (バ row)
  { id: 'k-ba', hiragana: 'ば', katakana: 'バ', romaji: 'ba', row: 'b', column: 'a', type: 'dakuten', mnemonic: 'ハ + dakuten = BA' },
  { id: 'k-bi', hiragana: 'び', katakana: 'ビ', romaji: 'bi', row: 'b', column: 'i', type: 'dakuten', mnemonic: 'ヒ + dakuten = BI' },
  { id: 'k-bu', hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', row: 'b', column: 'u', type: 'dakuten', mnemonic: 'フ + dakuten = BU' },
  { id: 'k-be', hiragana: 'べ', katakana: 'ベ', romaji: 'be', row: 'b', column: 'e', type: 'dakuten', mnemonic: 'ヘ + dakuten = BE' },
  { id: 'k-bo', hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', row: 'b', column: 'o', type: 'dakuten', mnemonic: 'ホ + dakuten = BO' },
];

// Handakuten (p sounds - 半濁音)
export const handakutenKatakana: KanaCharacter[] = [
  { id: 'k-pa', hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', row: 'p', column: 'a', type: 'handakuten', mnemonic: 'ハ + handakuten = PA' },
  { id: 'k-pi', hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', row: 'p', column: 'i', type: 'handakuten', mnemonic: 'ヒ + handakuten = PI' },
  { id: 'k-pu', hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', row: 'p', column: 'u', type: 'handakuten', mnemonic: 'フ + handakuten = PU' },
  { id: 'k-pe', hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', row: 'p', column: 'e', type: 'handakuten', mnemonic: 'ヘ + handakuten = PE' },
  { id: 'k-po', hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', row: 'p', column: 'o', type: 'handakuten', mnemonic: 'ホ + handakuten = PO' },
];

// Combination sounds (yōon - 拗音)
export const comboKatakana: KanaCharacter[] = [
  // K + y
  { id: 'k-kya', hiragana: 'きゃ', katakana: 'キャ', romaji: 'kya', row: 'ky', column: 'a', type: 'combo', mnemonic: 'キ + small ャ' },
  { id: 'k-kyu', hiragana: 'きゅ', katakana: 'キュ', romaji: 'kyu', row: 'ky', column: 'u', type: 'combo', mnemonic: 'キ + small ュ' },
  { id: 'k-kyo', hiragana: 'きょ', katakana: 'キョ', romaji: 'kyo', row: 'ky', column: 'o', type: 'combo', mnemonic: 'キ + small ョ' },

  // Sh + y (シャ)
  { id: 'k-sha', hiragana: 'しゃ', katakana: 'シャ', romaji: 'sha', row: 'sh', column: 'a', type: 'combo', mnemonic: 'シ + small ャ' },
  { id: 'k-shu', hiragana: 'しゅ', katakana: 'シュ', romaji: 'shu', row: 'sh', column: 'u', type: 'combo', mnemonic: 'シ + small ュ' },
  { id: 'k-sho', hiragana: 'しょ', katakana: 'ショ', romaji: 'sho', row: 'sh', column: 'o', type: 'combo', mnemonic: 'シ + small ョ' },

  // Ch + y (チャ)
  { id: 'k-cha', hiragana: 'ちゃ', katakana: 'チャ', romaji: 'cha', row: 'ch', column: 'a', type: 'combo', mnemonic: 'チ + small ャ' },
  { id: 'k-chu', hiragana: 'ちゅ', katakana: 'チュ', romaji: 'chu', row: 'ch', column: 'u', type: 'combo', mnemonic: 'チ + small ュ' },
  { id: 'k-cho', hiragana: 'ちょ', katakana: 'チョ', romaji: 'cho', row: 'ch', column: 'o', type: 'combo', mnemonic: 'チ + small ョ' },

  // N + y (ニャ)
  { id: 'k-nya', hiragana: 'にゃ', katakana: 'ニャ', romaji: 'nya', row: 'ny', column: 'a', type: 'combo', mnemonic: 'ニ + small ャ' },
  { id: 'k-nyu', hiragana: 'にゅ', katakana: 'ニュ', romaji: 'nyu', row: 'ny', column: 'u', type: 'combo', mnemonic: 'ニ + small ュ' },
  { id: 'k-nyo', hiragana: 'にょ', katakana: 'ニョ', romaji: 'nyo', row: 'ny', column: 'o', type: 'combo', mnemonic: 'ニ + small ョ' },

  // H + y (ヒャ)
  { id: 'k-hya', hiragana: 'ひゃ', katakana: 'ヒャ', romaji: 'hya', row: 'hy', column: 'a', type: 'combo', mnemonic: 'ヒ + small ャ' },
  { id: 'k-hyu', hiragana: 'ひゅ', katakana: 'ヒュ', romaji: 'hyu', row: 'hy', column: 'u', type: 'combo', mnemonic: 'ヒ + small ュ' },
  { id: 'k-hyo', hiragana: 'ひょ', katakana: 'ヒョ', romaji: 'hyo', row: 'hy', column: 'o', type: 'combo', mnemonic: 'ヒ + small ョ' },

  // M + y (ミャ)
  { id: 'k-mya', hiragana: 'みゃ', katakana: 'ミャ', romaji: 'mya', row: 'my', column: 'a', type: 'combo', mnemonic: 'ミ + small ャ' },
  { id: 'k-myu', hiragana: 'みゅ', katakana: 'ミュ', romaji: 'myu', row: 'my', column: 'u', type: 'combo', mnemonic: 'ミ + small ュ' },
  { id: 'k-myo', hiragana: 'みょ', katakana: 'ミョ', romaji: 'myo', row: 'my', column: 'o', type: 'combo', mnemonic: 'ミ + small ョ' },

  // R + y (リャ)
  { id: 'k-rya', hiragana: 'りゃ', katakana: 'リャ', romaji: 'rya', row: 'ry', column: 'a', type: 'combo', mnemonic: 'リ + small ャ' },
  { id: 'k-ryu', hiragana: 'りゅ', katakana: 'リュ', romaji: 'ryu', row: 'ry', column: 'u', type: 'combo', mnemonic: 'リ + small ュ' },
  { id: 'k-ryo', hiragana: 'りょ', katakana: 'リョ', romaji: 'ryo', row: 'ry', column: 'o', type: 'combo', mnemonic: 'リ + small ョ' },

  // G + y (ギャ)
  { id: 'k-gya', hiragana: 'ぎゃ', katakana: 'ギャ', romaji: 'gya', row: 'gy', column: 'a', type: 'combo', mnemonic: 'ギ + small ャ' },
  { id: 'k-gyu', hiragana: 'ぎゅ', katakana: 'ギュ', romaji: 'gyu', row: 'gy', column: 'u', type: 'combo', mnemonic: 'ギ + small ュ' },
  { id: 'k-gyo', hiragana: 'ぎょ', katakana: 'ギョ', romaji: 'gyo', row: 'gy', column: 'o', type: 'combo', mnemonic: 'ギ + small ョ' },

  // J + y (ジャ)
  { id: 'k-ja', hiragana: 'じゃ', katakana: 'ジャ', romaji: 'ja', row: 'j', column: 'a', type: 'combo', mnemonic: 'ジ + small ャ' },
  { id: 'k-ju', hiragana: 'じゅ', katakana: 'ジュ', romaji: 'ju', row: 'j', column: 'u', type: 'combo', mnemonic: 'ジ + small ュ' },
  { id: 'k-jo', hiragana: 'じょ', katakana: 'ジョ', romaji: 'jo', row: 'j', column: 'o', type: 'combo', mnemonic: 'ジ + small ョ' },

  // B + y (ビャ)
  { id: 'k-bya', hiragana: 'びゃ', katakana: 'ビャ', romaji: 'bya', row: 'by', column: 'a', type: 'combo', mnemonic: 'ビ + small ャ' },
  { id: 'k-byu', hiragana: 'びゅ', katakana: 'ビュ', romaji: 'byu', row: 'by', column: 'u', type: 'combo', mnemonic: 'ビ + small ュ' },
  { id: 'k-byo', hiragana: 'びょ', katakana: 'ビョ', romaji: 'byo', row: 'by', column: 'o', type: 'combo', mnemonic: 'ビ + small ョ' },

  // P + y (ピャ)
  { id: 'k-pya', hiragana: 'ぴゃ', katakana: 'ピャ', romaji: 'pya', row: 'py', column: 'a', type: 'combo', mnemonic: 'ピ + small ャ' },
  { id: 'k-pyu', hiragana: 'ぴゅ', katakana: 'ピュ', romaji: 'pyu', row: 'py', column: 'u', type: 'combo', mnemonic: 'ピ + small ュ' },
  { id: 'k-pyo', hiragana: 'ぴょ', katakana: 'ピョ', romaji: 'pyo', row: 'py', column: 'o', type: 'combo', mnemonic: 'ピ + small ョ' },
];

// Extended katakana for foreign sounds (not in hiragana)
export const extendedKatakana: KanaCharacter[] = [
  // V sounds (rare, used for foreign words)
  { id: 'k-va', hiragana: '', katakana: 'ヴァ', romaji: 'va', row: 'v', column: 'a', type: 'special', mnemonic: 'ウ + dakuten + small ァ = VA (as in Violin)' },
  { id: 'k-vi', hiragana: '', katakana: 'ヴィ', romaji: 'vi', row: 'v', column: 'i', type: 'special', mnemonic: 'ウ + dakuten + small ィ = VI' },
  { id: 'k-vu', hiragana: '', katakana: 'ヴ', romaji: 'vu', row: 'v', column: 'u', type: 'special', mnemonic: 'ウ + dakuten = VU' },
  { id: 'k-ve', hiragana: '', katakana: 'ヴェ', romaji: 've', row: 'v', column: 'e', type: 'special', mnemonic: 'ウ + dakuten + small ェ = VE' },
  { id: 'k-vo', hiragana: '', katakana: 'ヴォ', romaji: 'vo', row: 'v', column: 'o', type: 'special', mnemonic: 'ウ + dakuten + small ォ = VO' },

  // F sounds (for foreign words)
  { id: 'k-fa', hiragana: '', katakana: 'ファ', romaji: 'fa', row: 'f', column: 'a', type: 'special', mnemonic: 'フ + small ァ = FA (as in FAmily)' },
  { id: 'k-fi', hiragana: '', katakana: 'フィ', romaji: 'fi', row: 'f', column: 'i', type: 'special', mnemonic: 'フ + small ィ = FI (as in FIsh)' },
  { id: 'k-fe', hiragana: '', katakana: 'フェ', romaji: 'fe', row: 'f', column: 'e', type: 'special', mnemonic: 'フ + small ェ = FE (as in FEtch)' },
  { id: 'k-fo', hiragana: '', katakana: 'フォ', romaji: 'fo', row: 'f', column: 'o', type: 'special', mnemonic: 'フ + small ォ = FO (as in FOrk)' },

  // W sounds (for foreign words)
  { id: 'k-wi', hiragana: '', katakana: 'ウィ', romaji: 'wi', row: 'w', column: 'i', type: 'special', mnemonic: 'ウ + small ィ = WI (as in WIn)' },
  { id: 'k-we', hiragana: '', katakana: 'ウェ', romaji: 'we', row: 'w', column: 'e', type: 'special', mnemonic: 'ウ + small ェ = WE (as in WEb)' },
  { id: 'k-wo-ext', hiragana: '', katakana: 'ウォ', romaji: 'wo', row: 'w', column: 'o', type: 'special', mnemonic: 'ウ + small ォ = WO (as in WOrld)' },

  // T sounds (for foreign words)
  { id: 'k-ti', hiragana: '', katakana: 'ティ', romaji: 'ti', row: 't', column: 'i', type: 'special', mnemonic: 'テ + small ィ = TI (as in TIger)' },
  { id: 'k-tu', hiragana: '', katakana: 'トゥ', romaji: 'tu', row: 't', column: 'u', type: 'special', mnemonic: 'ト + small ゥ = TU (as in TWo)' },

  // D sounds (for foreign words)
  { id: 'k-di-ext', hiragana: '', katakana: 'ディ', romaji: 'di', row: 'd', column: 'i', type: 'special', mnemonic: 'デ + small ィ = DI (as in DIsney)' },
  { id: 'k-du-ext', hiragana: '', katakana: 'ドゥ', romaji: 'du', row: 'd', column: 'u', type: 'special', mnemonic: 'ド + small ゥ = DU (as in DO)' },

  // Sh/J extended
  { id: 'k-she', hiragana: '', katakana: 'シェ', romaji: 'she', row: 'sh', column: 'e', type: 'special', mnemonic: 'シ + small ェ = SHE' },
  { id: 'k-je', hiragana: '', katakana: 'ジェ', romaji: 'je', row: 'j', column: 'e', type: 'special', mnemonic: 'ジ + small ェ = JE (as in JEt)' },

  // Ch extended
  { id: 'k-che', hiragana: '', katakana: 'チェ', romaji: 'che', row: 'ch', column: 'e', type: 'special', mnemonic: 'チ + small ェ = CHE (as in CHEck)' },
];

// Common katakana words for practice
export const katakanaExamples = {
  food: [
    { katakana: 'コーヒー', romaji: 'koohii', english: 'coffee' },
    { katakana: 'ビール', romaji: 'biiru', english: 'beer' },
    { katakana: 'パン', romaji: 'pan', english: 'bread' },
    { katakana: 'サラダ', romaji: 'sarada', english: 'salad' },
    { katakana: 'ケーキ', romaji: 'keeki', english: 'cake' },
    { katakana: 'チョコレート', romaji: 'chokoreeto', english: 'chocolate' },
    { katakana: 'アイスクリーム', romaji: 'aisukuriimu', english: 'ice cream' },
    { katakana: 'ハンバーガー', romaji: 'hanbaagaa', english: 'hamburger' },
  ],
  technology: [
    { katakana: 'テレビ', romaji: 'terebi', english: 'TV/television' },
    { katakana: 'パソコン', romaji: 'pasokon', english: 'personal computer' },
    { katakana: 'スマホ', romaji: 'sumaho', english: 'smartphone' },
    { katakana: 'インターネット', romaji: 'intaanetto', english: 'internet' },
    { katakana: 'カメラ', romaji: 'kamera', english: 'camera' },
    { katakana: 'ゲーム', romaji: 'geemu', english: 'game' },
  ],
  places: [
    { katakana: 'ホテル', romaji: 'hoteru', english: 'hotel' },
    { katakana: 'レストラン', romaji: 'resutoran', english: 'restaurant' },
    { katakana: 'デパート', romaji: 'depaato', english: 'department store' },
    { katakana: 'コンビニ', romaji: 'konbini', english: 'convenience store' },
    { katakana: 'スーパー', romaji: 'suupaa', english: 'supermarket' },
  ],
  countries: [
    { katakana: 'アメリカ', romaji: 'amerika', english: 'America/USA' },
    { katakana: 'イギリス', romaji: 'igirisu', english: 'England/UK' },
    { katakana: 'フランス', romaji: 'furansu', english: 'France' },
    { katakana: 'ドイツ', romaji: 'doitsu', english: 'Germany' },
    { katakana: 'オーストラリア', romaji: 'oosutoraria', english: 'Australia' },
  ],
};

// Look-alike characters guide
export const katakanaLookAlikes = [
  {
    characters: ['シ', 'ツ'],
    explanation: 'シ (shi) has strokes going more horizontal/left, like a smiling face :). ツ (tsu) has strokes going more vertical/up, like splashing water.',
    tip: 'シ smiles sideways, ツ splashes up',
  },
  {
    characters: ['ソ', 'ン'],
    explanation: 'ソ (so) strokes go down and right (like "so" going away). ン (n) strokes go down and left (like nodding "no").',
    tip: 'ソ goes right (away), ン goes left (nodding)',
  },
  {
    characters: ['ノ', 'ソ', 'ン'],
    explanation: 'ノ (no) is just one stroke. ソ (so) and ン (n) have two strokes with different directions.',
    tip: 'ノ = 1 stroke, ソ/ン = 2 strokes',
  },
  {
    characters: ['ワ', 'ウ', 'フ'],
    explanation: 'ワ (wa) has an extra stroke inside. ウ (u) is more squared at top. フ (fu) has the angle going down-right.',
    tip: 'Count the strokes and angles',
  },
  {
    characters: ['ク', 'タ', 'ケ'],
    explanation: 'ク (ku) is simple 2 strokes. タ (ta) has extra horizontal line. ケ (ke) has the horizontal line higher.',
    tip: 'Look at where the horizontal line is',
  },
];

// All katakana combined
export const allKatakana: KanaCharacter[] = [
  ...basicKatakana,
  ...dakutenKatakana,
  ...handakutenKatakana,
  ...comboKatakana,
  ...extendedKatakana,
];

// Helper to get katakana by romaji
export function getKatakanaByRomaji(romaji: string): KanaCharacter | undefined {
  return allKatakana.find((k) => k.romaji === romaji);
}

// Helper to get katakana by character
export function getKatakanaByChar(char: string): KanaCharacter | undefined {
  return allKatakana.find((k) => k.katakana === char);
}

// Helper to convert hiragana to katakana
export function hiraganaToKatakana(hiragana: string): string {
  const char = allKatakana.find((k) => k.hiragana === hiragana);
  return char ? char.katakana : hiragana;
}
