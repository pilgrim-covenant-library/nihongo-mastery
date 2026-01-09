/**
 * N5 Grammar Content - Essential grammar patterns for JLPT N5
 *
 * Core patterns:
 * - です/だ copula
 * - て-form (ている, てください)
 * - Adjective conjugation
 * - Basic sentence structures
 * - Question patterns
 */

import { GrammarPoint, JapaneseChunk, JapaneseSentence } from '@/types/content';

// です/だ Copula
export const desuDaCopula: GrammarPoint = {
  id: 'gram-desu-da',
  title: 'です/だ (Copula)',
  pattern: [
    { jp: 'Noun', romaji: 'Noun', gloss: 'noun' },
    { jp: 'です', romaji: 'desu', gloss: 'is' },
  ],
  patternRomaji: 'Noun + です/だ',
  explanation: `The copula です (desu) and だ (da) are used to equate or describe something. です is polite, だ is plain/casual.

**Usage:**
- 私は学生**です**。(I am a student - polite)
- 私は学生**だ**。(I am a student - plain)

**Negative:**
- Polite: ではありません / じゃありません / じゃないです
- Plain: ではない / じゃない

**Past:**
- Polite: でした
- Plain: だった`,
  formation: [
    'Noun + です (polite)',
    'Noun + だ (plain)',
    'na-adjective + です/だ',
  ],
  level: 'N5',
  examples: [
    {
      id: 'desu-ex-1',
      chunks: [
        { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
        { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
        { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'This is a book.',
      fullRomaji: 'kore wa hon desu.',
      register: 'polite',
    },
    {
      id: 'desu-ex-2',
      chunks: [
        { jp: '田中さん', romaji: 'Tanaka-san', gloss: 'Mr. Tanaka', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
        { jp: 'いしゃ', romaji: 'isha', gloss: 'doctor', pos: 'noun' },
        { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'Mr. Tanaka is a doctor.',
      fullRomaji: 'Tanaka-san wa isha desu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Using です with i-adjectives in plain form (✗ 高いです → ✓ 高い)',
    'Forgetting that だ is NOT used after i-adjectives',
    'Using です in questions where it should be dropped',
  ],
  greekLens: {
    greekConcept: 'εἰμί (to be) + Predicate Nominative',
    explanation: 'Japanese です/だ functions like Greek εἰμί in equative sentences. Both languages use a copula to link subject and predicate nominative.',
    similarities: [
      'Both link subjects to predicates',
      'Both can be omitted in certain contexts',
    ],
    differences: [
      'Japanese copula does not inflect for person',
      'Japanese has polite/plain distinction',
      'Greek εἰμί shows full conjugation',
    ],
  },
  related: ['desu-negative', 'desu-past'],
  tags: ['copula', 'essential', 'polite', 'plain'],
};

// て-form Grammar
export const teForm: GrammarPoint = {
  id: 'gram-te-form',
  title: 'て-form (Verb Connective)',
  pattern: [
    { jp: 'Verb-て', romaji: 'Verb-te', gloss: 'verb connective' },
  ],
  patternRomaji: 'Verb-て',
  explanation: `The て-form is one of the most important verb forms in Japanese. It's used to:
1. Connect actions (and, then)
2. Form progressive (ている)
3. Make requests (てください)
4. Give/receive favors (てあげる/てもらう)

**Formation:**
- **Ichidan verbs:** Drop る, add て
  - たべる → たべて
  - みる → みて

- **Godan verbs:** Based on final consonant
  - う/つ/る → って (買う→買って, 待つ→待って, 帰る→帰って)
  - む/ぬ/ぶ → んで (飲む→飲んで, 死ぬ→死んで, 遊ぶ→遊んで)
  - く → いて (書く→書いて) Exception: 行く→行って
  - ぐ → いで (泳ぐ→泳いで)
  - す → して (話す→話して)

- **Irregular:**
  - する → して
  - くる → きて`,
  formation: [
    'Ichidan: Stem + て',
    'Godan う/つ/る: って',
    'Godan む/ぬ/ぶ: んで',
    'Godan く: いて (行く is exception: 行って)',
    'Godan ぐ: いで',
    'Godan す: して',
    'する → して',
    'くる → きて',
  ],
  level: 'N5',
  examples: [
    {
      id: 'te-ex-1',
      chunks: [
        { jp: 'あさ', romaji: 'asa', gloss: 'morning', pos: 'noun' },
        { jp: 'おきて', romaji: 'okite', gloss: 'wake up and', pos: 'verb' },
        { jp: '、', romaji: ',', pos: 'punct' },
        { jp: 'ごはん', romaji: 'gohan', gloss: 'meal', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'たべます', romaji: 'tabemasu', gloss: 'eat', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I wake up in the morning and eat breakfast.',
      fullRomaji: 'asa okite, gohan wo tabemasu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Forgetting special て-form of 行く (行って, not 行いて)',
    'Confusing う verbs with る ending (帰る is godan, not ichidan)',
    'Wrong consonant change for godan verbs',
  ],
  greekLens: {
    greekConcept: 'Participle (Present Active)',
    explanation: 'The て-form functions somewhat like Greek participles in connecting actions. Both can link sequential or simultaneous actions.',
    similarities: [
      'Both connect actions in sequence',
      'Both are essential for complex sentences',
    ],
    differences: [
      'て-form does not show tense or voice',
      'Greek participles agree with their referent',
      'て-form is also used for requests and progressives',
    ],
  },
  related: ['te-iru', 'te-kudasai', 'te-form-negative'],
  tags: ['conjugation', 'essential', 'connective'],
};

// ている Progressive
export const teIru: GrammarPoint = {
  id: 'gram-te-iru',
  title: 'ている (Progressive/Resultative)',
  pattern: [
    { jp: 'Verb-て', romaji: 'Verb-te', gloss: 'verb connective' },
    { jp: 'いる', romaji: 'iru', gloss: 'be doing' },
  ],
  patternRomaji: 'Verb-て + いる',
  explanation: `ている has two main meanings:
1. **Progressive action** (ongoing): 食べている "is eating"
2. **Resultative state**: 結婚している "is married" (result of getting married)

The polite form is ています (teimasu).

**Usage depends on verb type:**
- **Action verbs:** Progressive (今、食べている = currently eating)
- **Change-of-state verbs:** Result state (結婚している = is married)
- **Some verbs:** Both possible depending on context`,
  formation: [
    'Verb-て + いる (plain)',
    'Verb-て + います (polite)',
  ],
  level: 'N5',
  examples: [
    {
      id: 'teiru-ex-1',
      chunks: [
        { jp: '今', romaji: 'ima', gloss: 'now', pos: 'noun' },
        { jp: '、', romaji: ',', pos: 'punct' },
        { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'よんでいます', romaji: 'yondeimasu', gloss: 'am reading', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I am reading a book now.',
      fullRomaji: 'ima, hon wo yondeimasu.',
      register: 'polite',
    },
    {
      id: 'teiru-ex-2',
      chunks: [
        { jp: 'あに', romaji: 'ani', gloss: 'older brother', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
        { jp: 'とうきょう', romaji: 'toukyou', gloss: 'Tokyo', pos: 'noun' },
        { jp: 'に', romaji: 'ni', gloss: 'in', pos: 'particle' },
        { jp: 'すんでいます', romaji: 'sundeimasu', gloss: 'lives', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'My older brother lives in Tokyo.',
      fullRomaji: 'ani wa toukyou ni sundeimasu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Using ている for all verbs like English progressive',
    'Not recognizing resultative meaning (知っている = know, not knowing)',
    'Confusing 住んでいる (live) with ongoing action',
  ],
  greekLens: {
    greekConcept: 'Present Tense (Imperfective) + Perfect (Resultative)',
    explanation: 'Japanese ている combines aspects similar to Greek present (for ongoing actions) and perfect (for resultative states).',
    similarities: [
      'Both can express ongoing actions',
      'Both have aspectual nuances',
    ],
    differences: [
      'Japanese ている covers both progressive AND resultative',
      'Greek uses different tenses for these functions',
    ],
  },
  related: ['te-form', 'te-aru'],
  tags: ['progressive', 'resultative', 'aspect', 'essential'],
};

// てください Request
export const teKudasai: GrammarPoint = {
  id: 'gram-te-kudasai',
  title: 'てください (Polite Request)',
  pattern: [
    { jp: 'Verb-て', romaji: 'Verb-te', gloss: 'verb connective' },
    { jp: 'ください', romaji: 'kudasai', gloss: 'please' },
  ],
  patternRomaji: 'Verb-て + ください',
  explanation: `てください is used to make polite requests. It's equivalent to "Please do X."

**Formation:**
- Verb て-form + ください
- 食べて + ください = Please eat
- 待って + ください = Please wait

**Negative request:**
- Verb ないで + ください = Please don't...
- 食べないでください = Please don't eat`,
  formation: [
    'Verb-て + ください (please do)',
    'Verb-ないで + ください (please don\'t)',
  ],
  level: 'N5',
  examples: [
    {
      id: 'tekudasai-ex-1',
      chunks: [
        { jp: 'ちょっと', romaji: 'chotto', gloss: 'a little', pos: 'adverb' },
        { jp: 'まって', romaji: 'matte', gloss: 'wait', pos: 'verb' },
        { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'Please wait a moment.',
      fullRomaji: 'chotto matte kudasai.',
      register: 'polite',
    },
    {
      id: 'tekudasai-ex-2',
      chunks: [
        { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
        { jp: 'で', romaji: 'de', gloss: 'in', pos: 'particle' },
        { jp: 'はなして', romaji: 'hanashite', gloss: 'speak', pos: 'verb' },
        { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'Please speak in Japanese.',
      fullRomaji: 'nihongo de hanashite kudasai.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Using てください in too casual situations',
    'Forgetting negative form uses ないで, not なくて',
  ],
  related: ['te-form', 'naide-kudasai'],
  tags: ['request', 'polite', 'essential'],
};

// i-Adjective Conjugation
export const iAdjectiveConjugation: GrammarPoint = {
  id: 'gram-i-adj-conjugation',
  title: 'i-Adjective Conjugation',
  pattern: [
    { jp: '〜い', romaji: '~i', gloss: 'i-adjective' },
  ],
  patternRomaji: 'Adj-い conjugation',
  explanation: `i-adjectives (い形容詞) end in い and conjugate by changing the ending.

**Present:**
- Affirmative: 高い (is expensive)
- Negative: 高くない (is not expensive)

**Past:**
- Affirmative: 高かった (was expensive)
- Negative: 高くなかった (was not expensive)

**て-form:** 高くて (being expensive, and...)
**Adverb:** 高く (expensively)

Note: いい (good) is irregular: よくない, よかった, よくなかった`,
  formation: [
    'Present: ~い',
    'Negative: ~くない',
    'Past: ~かった',
    'Past Negative: ~くなかった',
    'て-form: ~くて',
    'Adverb: ~く',
  ],
  level: 'N5',
  examples: [
    {
      id: 'iadj-ex-1',
      chunks: [
        { jp: 'この', romaji: 'kono', gloss: 'this', pos: 'adj' },
        { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
        { jp: 'おもしろい', romaji: 'omoshiroi', gloss: 'interesting', pos: 'adj' },
        { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'This book is interesting.',
      fullRomaji: 'kono hon wa omoshiroi desu.',
      register: 'polite',
    },
    {
      id: 'iadj-ex-2',
      chunks: [
        { jp: 'きのう', romaji: 'kinou', gloss: 'yesterday', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
        { jp: 'さむかった', romaji: 'samukatta', gloss: 'was cold', pos: 'adj' },
        { jp: 'です', romaji: 'desu', gloss: '', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'Yesterday was cold.',
      fullRomaji: 'kinou wa samukatta desu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Forgetting that いい conjugates as よい (よくない, よかった)',
    'Adding だ after i-adjectives (✗ 高いだ)',
    'Using the wrong form with です (high-polite: 高いです)',
  ],
  greekLens: {
    greekConcept: 'Adjective Declension + Tense',
    explanation: 'Japanese i-adjectives conjugate somewhat like verbs, showing tense. Greek adjectives decline for case/gender/number but show tense through accompanying verbs.',
    differences: [
      'Japanese adjectives show tense directly',
      'Greek adjectives rely on copula for tense',
      'Japanese has fewer forms but they encode more information',
    ],
  },
  related: ['na-adj-conjugation'],
  tags: ['adjective', 'conjugation', 'essential'],
};

// na-Adjective Conjugation
export const naAdjectiveConjugation: GrammarPoint = {
  id: 'gram-na-adj-conjugation',
  title: 'na-Adjective Conjugation',
  pattern: [
    { jp: 'Adj-な', romaji: 'Adj-na', gloss: 'na-adjective modifier' },
    { jp: 'Noun', romaji: 'Noun', gloss: 'modified noun' },
  ],
  patternRomaji: 'na-Adjective + な + Noun',
  explanation: `na-adjectives (な形容詞) use な when modifying nouns directly. They conjugate using the copula.

**Modifying nouns:**
- 静かな部屋 (quiet room) - use な

**Predicative:**
- 静かです (is quiet - polite)
- 静かだ (is quiet - plain)

**Negative:**
- 静かではありません / じゃありません (polite)
- 静かではない / じゃない (plain)

**Past:**
- 静かでした (was quiet - polite)
- 静かだった (was quiet - plain)`,
  formation: [
    'Modifying: Adj + な + Noun',
    'Present: Adj + です/だ',
    'Negative: Adj + ではない/じゃない',
    'Past: Adj + でした/だった',
    'て-form: Adj + で',
  ],
  level: 'N5',
  examples: [
    {
      id: 'naadj-ex-1',
      chunks: [
        { jp: 'しずかな', romaji: 'shizukana', gloss: 'quiet', pos: 'adj' },
        { jp: 'へや', romaji: 'heya', gloss: 'room', pos: 'noun' },
        { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
        { jp: 'すきです', romaji: 'sukidesu', gloss: 'like', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I like quiet rooms.',
      fullRomaji: 'shizukana heya ga suki desu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Forgetting な when modifying nouns',
    'Adding な when adjective is predicative (✗ 静かなです)',
    'Using い conjugation patterns with na-adjectives',
  ],
  related: ['i-adj-conjugation', 'desu-da'],
  tags: ['adjective', 'conjugation', 'essential'],
};

// か Question Particle
export const questionKa: GrammarPoint = {
  id: 'gram-question-ka',
  title: 'か (Question Particle)',
  pattern: [
    { jp: 'Sentence', romaji: 'Sentence', gloss: 'statement' },
    { jp: 'か', romaji: 'ka', gloss: '?' },
  ],
  patternRomaji: 'Sentence + か',
  explanation: `か turns statements into yes/no questions. In polite speech, add か at the end.

**Formation:**
- Statement + か = Question
- 学生です → 学生ですか？(Are you a student?)

**With question words:**
- 何 (what), 誰 (who), どこ (where), いつ (when), etc.
- なにを食べますか？(What will you eat?)

**In casual speech:**
- か may be dropped, rising intonation indicates question
- Or use の instead: 学生なの？`,
  formation: [
    'Polite: Verb/Adj/Noun + です + か',
    'Casual: Rising intonation or + の',
  ],
  level: 'N5',
  examples: [
    {
      id: 'ka-ex-1',
      chunks: [
        { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
        { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
        { jp: 'わかります', romaji: 'wakarimasu', gloss: 'understand', pos: 'verb' },
        { jp: 'か', romaji: 'ka', gloss: '?', pos: 'particle' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'Do you understand Japanese?',
      fullRomaji: 'nihongo ga wakarimasu ka.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Using か with rising intonation (only one is needed)',
    'Forgetting か changes word order with question words',
  ],
  greekLens: {
    greekConcept: 'ἆρα / Interrogative Particles',
    explanation: 'Japanese か functions like Greek ἆρα to mark questions. Both turn statements into questions without changing word order.',
    similarities: [
      'Both mark questions without changing word order',
      'Both can be combined with question words',
    ],
    differences: [
      'Japanese ka is sentence-final',
      'Greek ἆρα is sentence-initial',
    ],
  },
  related: ['question-words', 'no-question'],
  tags: ['question', 'particle', 'essential'],
};

// たら Conditional
export const taraConditional: GrammarPoint = {
  id: 'gram-tara-conditional',
  title: 'たら (If/When Conditional)',
  pattern: [
    { jp: 'Verb-たら', romaji: 'Verb-tara', gloss: 'if/when' },
  ],
  patternRomaji: 'Verb-た + ら',
  explanation: `たら is the most common conditional form. It means "if/when" and is formed from the past tense + ら.

**Formation:**
- Verb た-form + ら: 食べたら (if/when eat)
- i-adj かった + ら: 高かったら (if expensive)
- na-adj だった + ら: 静かだったら (if quiet)
- Noun だった + ら: 学生だったら (if student)

**Nuance:**
- Often implies a specific, one-time condition
- Can be used for hypothetical or actual future events
- 雨が降ったら、行きません (If it rains, I won't go)`,
  formation: [
    'Verb: た-form + ら',
    'i-adj: かった + ら',
    'na-adj: だった + ら',
    'Noun: だった + ら',
  ],
  level: 'N5',
  examples: [
    {
      id: 'tara-ex-1',
      chunks: [
        { jp: 'あめ', romaji: 'ame', gloss: 'rain', pos: 'noun' },
        { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
        { jp: 'ふったら', romaji: 'futtara', gloss: 'if falls', pos: 'verb' },
        { jp: '、', romaji: ',', pos: 'punct' },
        { jp: 'いきません', romaji: 'ikimasen', gloss: "won't go", pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: "If it rains, I won't go.",
      fullRomaji: 'ame ga futtara, ikimasen.',
      register: 'polite',
    },
    {
      id: 'tara-ex-2',
      chunks: [
        { jp: 'うち', romaji: 'uchi', gloss: 'home', pos: 'noun' },
        { jp: 'に', romaji: 'ni', gloss: 'to', pos: 'particle' },
        { jp: 'かえったら', romaji: 'kaettara', gloss: 'when return', pos: 'verb' },
        { jp: '、', romaji: ',', pos: 'punct' },
        { jp: 'でんわ', romaji: 'denwa', gloss: 'phone', pos: 'noun' },
        { jp: 'して', romaji: 'shite', gloss: 'do', pos: 'verb' },
        { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'When you get home, please call me.',
      fullRomaji: 'uchi ni kaettara, denwa shite kudasai.',
      register: 'polite',
    },
  ],
  greekLens: {
    greekConcept: 'εἰ + Optative/Indicative',
    explanation: 'Japanese たら corresponds to Greek conditional clauses with εἰ. Both can express future less vivid or general conditions.',
    similarities: [
      'Both express conditional relationships',
      'Both can be future-oriented or hypothetical',
    ],
    differences: [
      'Japanese たら is verbal suffix',
      'Greek uses particle + mood changes',
    ],
  },
  related: ['to-conditional', 'ba-conditional', 'nara-conditional'],
  tags: ['conditional', 'essential'],
};

// より Comparison
export const yoriComparison: GrammarPoint = {
  id: 'gram-yori-comparison',
  title: 'より (Comparison)',
  pattern: [
    { jp: 'A', romaji: 'A', gloss: 'item A' },
    { jp: 'より', romaji: 'yori', gloss: 'than' },
    { jp: 'B', romaji: 'B', gloss: 'item B' },
    { jp: 'のほうが', romaji: 'no hou ga', gloss: 'is more' },
  ],
  patternRomaji: 'A より B のほうが Adj',
  explanation: `より means "than" and is used for comparisons.

**Patterns:**
- A より B のほうが... = B is more... than A
- A は B より... = A is more... than B

**Examples:**
- 肉より魚のほうが好きです (I like fish more than meat)
- 東京は大阪より大きいです (Tokyo is bigger than Osaka)

**Superlative:**
- 一番 (ichiban) + adj = most/best
- 日本語が一番難しいです (Japanese is the most difficult)`,
  formation: [
    'A より B のほうが + adj',
    'A は B より + adj',
    '一番 + adj (superlative)',
  ],
  level: 'N5',
  examples: [
    {
      id: 'yori-ex-1',
      chunks: [
        { jp: 'にく', romaji: 'niku', gloss: 'meat', pos: 'noun' },
        { jp: 'より', romaji: 'yori', gloss: 'than', pos: 'particle' },
        { jp: 'さかな', romaji: 'sakana', gloss: 'fish', pos: 'noun' },
        { jp: 'の', romaji: 'no', gloss: "'s", pos: 'particle' },
        { jp: 'ほう', romaji: 'hou', gloss: 'side', pos: 'noun' },
        { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
        { jp: 'すきです', romaji: 'sukidesu', gloss: 'like', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I like fish more than meat.',
      fullRomaji: 'niku yori sakana no hou ga suki desu.',
      register: 'polite',
    },
  ],
  greekLens: {
    greekConcept: 'Genitive of Comparison / ἤ',
    explanation: 'Japanese より functions like Greek genitive of comparison or ἤ. Both mark the standard of comparison.',
    similarities: [
      'Both introduce the compared element',
      'Both work with comparative adjectives',
    ],
    differences: [
      'Japanese より is a particle',
      'Greek uses case marking or conjunction',
    ],
  },
  related: ['hou-ga', 'ichiban'],
  tags: ['comparison', 'essential'],
};

// All N5 grammar points
export const allN5Grammar: GrammarPoint[] = [
  desuDaCopula,
  teForm,
  teIru,
  teKudasai,
  iAdjectiveConjugation,
  naAdjectiveConjugation,
  questionKa,
  taraConditional,
  yoriComparison,
];

// Export by category
export const grammarByCategory = {
  copula: [desuDaCopula],
  verbForms: [teForm, teIru, teKudasai],
  adjectives: [iAdjectiveConjugation, naAdjectiveConjugation],
  particles: [questionKa],
  conditionals: [taraConditional],
  comparison: [yoriComparison],
};

// Helper to get grammar by ID
export function getGrammarById(id: string): GrammarPoint | undefined {
  return allN5Grammar.find((g) => g.id === id);
}
