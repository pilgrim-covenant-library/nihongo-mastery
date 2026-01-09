/**
 * N5 Nouns - Essential noun vocabulary for JLPT N5
 *
 * Organized by category for easier learning:
 * - Numbers and counters
 * - Time words
 * - Family
 * - Food and drink
 * - Places
 * - Objects
 */

import { VocabularyItem, JapaneseChunk, JapaneseSentence } from '@/types/content';

// Helper to create vocabulary items
function createNoun(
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
    partOfSpeech: 'noun',
    level: 'N5',
    pitchAccent,
    examples,
    tags: ['n5', 'noun', ...tags],
  };
}

// Numbers
export const numberNouns: VocabularyItem[] = [
  createNoun('noun-ichi', '一', 'ichi', ['one'], ['number'], 'HLL'),
  createNoun('noun-ni', '二', 'ni', ['two'], ['number'], 'HL'),
  createNoun('noun-san', '三', 'san', ['three'], ['number'], 'HL'),
  createNoun('noun-yon', '四', 'yon', ['four'], ['number'], 'HL'),
  createNoun('noun-go', '五', 'go', ['five'], ['number'], 'HL'),
  createNoun('noun-roku', '六', 'roku', ['six'], ['number'], 'LH'),
  createNoun('noun-nana', '七', 'nana', ['seven'], ['number'], 'LH'),
  createNoun('noun-hachi', '八', 'hachi', ['eight'], ['number'], 'LH'),
  createNoun('noun-kyuu', '九', 'kyuu', ['nine'], ['number'], 'HL'),
  createNoun('noun-juu', '十', 'juu', ['ten'], ['number'], 'HL'),
  createNoun('noun-hyaku', '百', 'hyaku', ['hundred'], ['number'], 'LHH'),
  createNoun('noun-sen', '千', 'sen', ['thousand'], ['number'], 'HL'),
  createNoun('noun-man', '万', 'man', ['ten thousand'], ['number'], 'HL'),
  createNoun('noun-zero', 'ゼロ', 'zero', ['zero'], ['number'], 'LH'),
];

// Time words
export const timeNouns: VocabularyItem[] = [
  createNoun('noun-ima', '今', 'ima', ['now'], ['time'], 'HL'),
  createNoun('noun-kyou', '今日', 'kyou', ['today'], ['time'], 'LH', 'きょう'),
  createNoun('noun-ashita', '明日', 'ashita', ['tomorrow'], ['time'], 'LHH', 'あした'),
  createNoun('noun-kinou', '昨日', 'kinou', ['yesterday'], ['time'], 'LHH', 'きのう'),
  createNoun('noun-asa', '朝', 'asa', ['morning'], ['time'], 'LH'),
  createNoun('noun-hiru', '昼', 'hiru', ['noon', 'daytime'], ['time'], 'LH'),
  createNoun('noun-yoru', '夜', 'yoru', ['night'], ['time'], 'LH'),
  createNoun('noun-ban', '晩', 'ban', ['evening', 'night'], ['time'], 'HL'),
  createNoun('noun-gozen', '午前', 'gozen', ['morning', 'AM'], ['time'], 'LHH'),
  createNoun('noun-gogo', '午後', 'gogo', ['afternoon', 'PM'], ['time'], 'LHH'),
  createNoun('noun-shuumatsu', '週末', 'shuumatsu', ['weekend'], ['time'], 'LHHH', 'しゅうまつ'),
  createNoun('noun-mainichi', '毎日', 'mainichi', ['every day'], ['time'], 'LHHH'),
  createNoun('noun-maishuu', '毎週', 'maishuu', ['every week'], ['time'], 'LHHH'),
  createNoun('noun-maitoshi', '毎年', 'maitoshi', ['every year'], ['time'], 'LHHH'),
  createNoun('noun-jikan', '時間', 'jikan', ['time', 'hour'], ['time'], 'LHH'),
  createNoun('noun-fun', '分', 'fun', ['minute'], ['time'], 'HL'),
  createNoun('noun-byou', '秒', 'byou', ['second'], ['time'], 'HL'),
];

// Days of the week
export const dayNouns: VocabularyItem[] = [
  createNoun('noun-getsuyoubi', '月曜日', 'getsuyoubi', ['Monday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-kayoubi', '火曜日', 'kayoubi', ['Tuesday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-suiyoubi', '水曜日', 'suiyoubi', ['Wednesday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-mokuyoubi', '木曜日', 'mokuyoubi', ['Thursday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-kinyoubi', '金曜日', 'kinyoubi', ['Friday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-doyoubi', '土曜日', 'doyoubi', ['Saturday'], ['day', 'time'], 'LHHHH'),
  createNoun('noun-nichiyoubi', '日曜日', 'nichiyoubi', ['Sunday'], ['day', 'time'], 'LHHHH'),
];

// Months
export const monthNouns: VocabularyItem[] = [
  createNoun('noun-ichigatsu', '一月', 'ichigatsu', ['January'], ['month', 'time'], 'LHHH'),
  createNoun('noun-nigatsu', '二月', 'nigatsu', ['February'], ['month', 'time'], 'LHHH'),
  createNoun('noun-sangatsu', '三月', 'sangatsu', ['March'], ['month', 'time'], 'LHHH'),
  createNoun('noun-shigatsu', '四月', 'shigatsu', ['April'], ['month', 'time'], 'LHHH'),
  createNoun('noun-gogatsu', '五月', 'gogatsu', ['May'], ['month', 'time'], 'LHHH'),
  createNoun('noun-rokugatsu', '六月', 'rokugatsu', ['June'], ['month', 'time'], 'LHHHH'),
  createNoun('noun-shichigatsu', '七月', 'shichigatsu', ['July'], ['month', 'time'], 'LHHHH'),
  createNoun('noun-hachigatsu', '八月', 'hachigatsu', ['August'], ['month', 'time'], 'LHHHH'),
  createNoun('noun-kugatsu', '九月', 'kugatsu', ['September'], ['month', 'time'], 'LHHH'),
  createNoun('noun-juugatsu', '十月', 'juugatsu', ['October'], ['month', 'time'], 'LHHHH'),
  createNoun('noun-juuichigatsu', '十一月', 'juuichigatsu', ['November'], ['month', 'time'], 'LHHHHH'),
  createNoun('noun-juunigatsu', '十二月', 'juunigatsu', ['December'], ['month', 'time'], 'LHHHHH'),
];

// Family
export const familyNouns: VocabularyItem[] = [
  createNoun('noun-kazoku', '家族', 'kazoku', ['family'], ['family'], 'LHH'),
  createNoun('noun-otousan', 'お父さん', 'otousan', ['father'], ['family'], 'LHHH'),
  createNoun('noun-okaasan', 'お母さん', 'okaasan', ['mother'], ['family'], 'LHHH'),
  createNoun('noun-oniisan', 'お兄さん', 'oniisan', ['older brother'], ['family'], 'LHHH'),
  createNoun('noun-oneesan', 'お姉さん', 'oneesan', ['older sister'], ['family'], 'LHHH'),
  createNoun('noun-otouto', '弟', 'otouto', ['younger brother'], ['family'], 'LHHH', 'おとうと'),
  createNoun('noun-imouto', '妹', 'imouto', ['younger sister'], ['family'], 'LHHH', 'いもうと'),
  createNoun('noun-kodomo', '子供', 'kodomo', ['child', 'children'], ['family'], 'LHH'),
  createNoun('noun-ojiisan', 'おじいさん', 'ojiisan', ['grandfather'], ['family'], 'LHHH'),
  createNoun('noun-obaasan', 'おばあさん', 'obaasan', ['grandmother'], ['family'], 'LHHH'),
  createNoun('noun-shujin', '主人', 'shujin', ['husband'], ['family'], 'LHH'),
  createNoun('noun-okusan', '奥さん', 'okusan', ['wife'], ['family'], 'LHH'),
];

// People
export const peopleNouns: VocabularyItem[] = [
  createNoun('noun-hito', '人', 'hito', ['person', 'people'], ['people'], 'HL'),
  createNoun('noun-otoko', '男', 'otoko', ['man', 'male'], ['people'], 'LHH'),
  createNoun('noun-onna', '女', 'onna', ['woman', 'female'], ['people'], 'LHH'),
  createNoun('noun-otokonoko', '男の子', 'otokonoko', ['boy'], ['people'], 'LHHHH'),
  createNoun('noun-onnanoko', '女の子', 'onnanoko', ['girl'], ['people'], 'LHHHH'),
  createNoun('noun-tomodachi', '友達', 'tomodachi', ['friend'], ['people'], 'LHHH'),
  createNoun('noun-sensei', '先生', 'sensei', ['teacher'], ['people'], 'LHH'),
  createNoun('noun-gakusei', '学生', 'gakusei', ['student'], ['people'], 'LHHH'),
  createNoun('noun-kaishain', '会社員', 'kaishain', ['company employee'], ['people', 'work'], 'LHHHH'),
  createNoun('noun-isha', '医者', 'isha', ['doctor'], ['people', 'work'], 'LH'),
  createNoun('noun-watashi', '私', 'watashi', ['I', 'me'], ['people', 'pronoun'], 'LHH'),
  createNoun('noun-anata', 'あなた', 'anata', ['you'], ['people', 'pronoun'], 'LHH'),
  createNoun('noun-kare', '彼', 'kare', ['he', 'him', 'boyfriend'], ['people', 'pronoun'], 'LH'),
  createNoun('noun-kanojo', '彼女', 'kanojo', ['she', 'her', 'girlfriend'], ['people', 'pronoun'], 'LHH'),
];

// Food and drink
export const foodNouns: VocabularyItem[] = [
  createNoun('noun-tabemono', '食べ物', 'tabemono', ['food'], ['food'], 'LHHH'),
  createNoun('noun-nomimono', '飲み物', 'nomimono', ['drink', 'beverage'], ['food'], 'LHHHH'),
  createNoun('noun-gohan', 'ご飯', 'gohan', ['rice', 'meal'], ['food'], 'LHH'),
  createNoun('noun-pan', 'パン', 'pan', ['bread'], ['food'], 'HL'),
  createNoun('noun-niku', '肉', 'niku', ['meat'], ['food'], 'LH'),
  createNoun('noun-sakana', '魚', 'sakana', ['fish'], ['food'], 'LHH'),
  createNoun('noun-yasai', '野菜', 'yasai', ['vegetable'], ['food'], 'LHH'),
  createNoun('noun-kudamono', '果物', 'kudamono', ['fruit'], ['food'], 'LHHH'),
  createNoun('noun-tamago', '卵', 'tamago', ['egg'], ['food'], 'LHH'),
  createNoun('noun-mizu', '水', 'mizu', ['water'], ['food', 'drink'], 'LH'),
  createNoun('noun-ocha', 'お茶', 'ocha', ['tea'], ['food', 'drink'], 'LH'),
  createNoun('noun-koohii', 'コーヒー', 'koohii', ['coffee'], ['food', 'drink'], 'LHHH'),
  createNoun('noun-gyuunyuu', '牛乳', 'gyuunyuu', ['milk'], ['food', 'drink'], 'LHHH'),
  createNoun('noun-juusu', 'ジュース', 'juusu', ['juice'], ['food', 'drink'], 'LHH'),
  createNoun('noun-biiru', 'ビール', 'biiru', ['beer'], ['food', 'drink'], 'LHH'),
  createNoun('noun-osake', 'お酒', 'osake', ['alcohol', 'sake'], ['food', 'drink'], 'LHH'),
  createNoun('noun-asagohan', '朝ご飯', 'asagohan', ['breakfast'], ['food'], 'LHHHH'),
  createNoun('noun-hirugohan', '昼ご飯', 'hirugohan', ['lunch'], ['food'], 'LHHHH'),
  createNoun('noun-bangohan', '晩ご飯', 'bangohan', ['dinner'], ['food'], 'LHHHH'),
];

// Places
export const placeNouns: VocabularyItem[] = [
  createNoun('noun-ie', '家', 'ie', ['house', 'home'], ['place'], 'LH'),
  createNoun('noun-uchi', 'うち', 'uchi', ['home', 'inside'], ['place'], 'HL'),
  createNoun('noun-heya', '部屋', 'heya', ['room'], ['place'], 'LH'),
  createNoun('noun-gakkou', '学校', 'gakkou', ['school'], ['place'], 'LHHH'),
  createNoun('noun-daigaku', '大学', 'daigaku', ['university'], ['place'], 'LHHH'),
  createNoun('noun-kaisha', '会社', 'kaisha', ['company'], ['place', 'work'], 'LHH'),
  createNoun('noun-mise', '店', 'mise', ['shop', 'store'], ['place'], 'LH'),
  createNoun('noun-eki', '駅', 'eki', ['station'], ['place'], 'LH'),
  createNoun('noun-ginkou', '銀行', 'ginkou', ['bank'], ['place'], 'LHHH'),
  createNoun('noun-byouin', '病院', 'byouin', ['hospital'], ['place'], 'LHHH'),
  createNoun('noun-hoteru', 'ホテル', 'hoteru', ['hotel'], ['place'], 'LHH'),
  createNoun('noun-resutoran', 'レストラン', 'resutoran', ['restaurant'], ['place'], 'LHHHH'),
  createNoun('noun-kouen', '公園', 'kouen', ['park'], ['place'], 'LHH'),
  createNoun('noun-toshokan', '図書館', 'toshokan', ['library'], ['place'], 'LHHH'),
  createNoun('noun-yuubinkyoku', '郵便局', 'yuubinkyoku', ['post office'], ['place'], 'LHHHHH'),
  createNoun('noun-kuukou', '空港', 'kuukou', ['airport'], ['place'], 'LHHH'),
  createNoun('noun-kuni', '国', 'kuni', ['country'], ['place'], 'LH'),
  createNoun('noun-machi', '町', 'machi', ['town'], ['place'], 'LH'),
];

// Objects
export const objectNouns: VocabularyItem[] = [
  createNoun('noun-mono', '物', 'mono', ['thing', 'object'], ['object'], 'LH'),
  createNoun('noun-hon', '本', 'hon', ['book'], ['object'], 'HL'),
  createNoun('noun-shinbun', '新聞', 'shinbun', ['newspaper'], ['object'], 'LHH'),
  createNoun('noun-zasshi', '雑誌', 'zasshi', ['magazine'], ['object'], 'LHH'),
  createNoun('noun-tegami', '手紙', 'tegami', ['letter'], ['object'], 'LHH'),
  createNoun('noun-denwa', '電話', 'denwa', ['telephone'], ['object'], 'LHH'),
  createNoun('noun-terebi', 'テレビ', 'terebi', ['television'], ['object'], 'LHH'),
  createNoun('noun-pasokon', 'パソコン', 'pasokon', ['computer'], ['object'], 'LHHH'),
  createNoun('noun-kamera', 'カメラ', 'kamera', ['camera'], ['object'], 'LHH'),
  createNoun('noun-tokei', '時計', 'tokei', ['clock', 'watch'], ['object'], 'LHH'),
  createNoun('noun-kasa', '傘', 'kasa', ['umbrella'], ['object'], 'LH'),
  createNoun('noun-kaban', 'かばん', 'kaban', ['bag'], ['object'], 'LHH'),
  createNoun('noun-saifu', '財布', 'saifu', ['wallet'], ['object'], 'LHH'),
  createNoun('noun-kagi', '鍵', 'kagi', ['key'], ['object'], 'LH'),
  createNoun('noun-megane', '眼鏡', 'megane', ['glasses'], ['object'], 'LHH'),
  createNoun('noun-isu', '椅子', 'isu', ['chair'], ['object'], 'LH'),
  createNoun('noun-tsukue', '机', 'tsukue', ['desk'], ['object'], 'LHH'),
  createNoun('noun-mado', '窓', 'mado', ['window'], ['object'], 'LH'),
  createNoun('noun-doa', 'ドア', 'doa', ['door'], ['object'], 'LH'),
  createNoun('noun-kuruma', '車', 'kuruma', ['car'], ['object'], 'LHH'),
  createNoun('noun-jitensha', '自転車', 'jitensha', ['bicycle'], ['object'], 'LHHH'),
  createNoun('noun-densha', '電車', 'densha', ['train'], ['object'], 'LHH'),
];

// Nature
export const natureNouns: VocabularyItem[] = [
  createNoun('noun-yama', '山', 'yama', ['mountain'], ['nature'], 'LH'),
  createNoun('noun-kawa', '川', 'kawa', ['river'], ['nature'], 'LH'),
  createNoun('noun-umi', '海', 'umi', ['sea', 'ocean'], ['nature'], 'LH'),
  createNoun('noun-sora', '空', 'sora', ['sky'], ['nature'], 'LH'),
  createNoun('noun-hana', '花', 'hana', ['flower'], ['nature'], 'LH'),
  createNoun('noun-ki', '木', 'ki', ['tree'], ['nature'], 'HL'),
  createNoun('noun-ame', '雨', 'ame', ['rain'], ['nature', 'weather'], 'LH'),
  createNoun('noun-yuki', '雪', 'yuki', ['snow'], ['nature', 'weather'], 'LH'),
  createNoun('noun-tenki', '天気', 'tenki', ['weather'], ['nature', 'weather'], 'LHH'),
];

// Body parts
export const bodyNouns: VocabularyItem[] = [
  createNoun('noun-karada', '体', 'karada', ['body'], ['body'], 'LHH'),
  createNoun('noun-atama', '頭', 'atama', ['head'], ['body'], 'LHH'),
  createNoun('noun-kao', '顔', 'kao', ['face'], ['body'], 'LH'),
  createNoun('noun-me', '目', 'me', ['eye'], ['body'], 'LH'),
  createNoun('noun-mimi', '耳', 'mimi', ['ear'], ['body'], 'LH'),
  createNoun('noun-hana-body', '鼻', 'hana', ['nose'], ['body'], 'LH'),
  createNoun('noun-kuchi', '口', 'kuchi', ['mouth'], ['body'], 'LH'),
  createNoun('noun-te', '手', 'te', ['hand'], ['body'], 'LH'),
  createNoun('noun-ashi', '足', 'ashi', ['foot', 'leg'], ['body'], 'LH'),
];

// All nouns combined
export const allN5Nouns: VocabularyItem[] = [
  ...numberNouns,
  ...timeNouns,
  ...dayNouns,
  ...monthNouns,
  ...familyNouns,
  ...peopleNouns,
  ...foodNouns,
  ...placeNouns,
  ...objectNouns,
  ...natureNouns,
  ...bodyNouns,
];

// Export by category for lesson organization
export const nounsByCategory = {
  numbers: numberNouns,
  time: timeNouns,
  days: dayNouns,
  months: monthNouns,
  family: familyNouns,
  people: peopleNouns,
  food: foodNouns,
  places: placeNouns,
  objects: objectNouns,
  nature: natureNouns,
  body: bodyNouns,
};

// Helper to get noun by ID
export function getNounById(id: string): VocabularyItem | undefined {
  return allN5Nouns.find((n) => n.id === id);
}
