/**
 * N5 Verbs Content - Basic verbs including movement verbs
 */

import { VocabularyItem, GrammarPoint, JapaneseSentence } from '@/types/content';

// Basic verbs vocabulary
export const basicVerbs: VocabularyItem[] = [
  // Movement verbs
  {
    id: 'verb-iku',
    word: { jp: 'いく', romaji: 'iku', gloss: 'go' },
    reading: 'いく',
    meanings: ['to go'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LH', // 行く is flat (0)
    examples: [
      {
        id: 'iku-ex-1',
        chunks: [
          { jp: 'がっこう', romaji: 'gakkou', gloss: 'school', pos: 'noun' },
          { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
          { jp: 'いきます', romaji: 'ikimasu', gloss: 'go', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I go to school.',
        fullRomaji: 'gakkou ni ikimasu.',
        register: 'polite',
      },
    ],
    related: ['くる', 'かえる'],
    tags: ['movement', 'godan', 'irregular-te'],
    culturalNote: 'いく is one of the most common verbs. In Japan, "going" often implies leaving one\'s current in-group location. Note: いってきます (I\'m leaving and coming back) is said when leaving home.',
  },
  {
    id: 'verb-kuru',
    word: { jp: 'くる', romaji: 'kuru', gloss: 'come' },
    reading: 'くる',
    meanings: ['to come'],
    partOfSpeech: 'verb (irregular)',
    level: 'N5',
    pitchAccent: 'HL', // 来る drops after く
    examples: [
      {
        id: 'kuru-ex-1',
        chunks: [
          { jp: 'ここ', romaji: 'koko', gloss: 'here', pos: 'noun' },
          { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
          { jp: 'きます', romaji: 'kimasu', gloss: 'come', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I come here.',
        fullRomaji: 'koko ni kimasu.',
        register: 'polite',
      },
    ],
    related: ['いく', 'かえる'],
    tags: ['movement', 'irregular'],
    culturalNote: 'くる implies movement toward the speaker or their in-group. It\'s one of only two irregular verbs in Japanese (with する). The response to いってきます is いってらっしゃい (go and come back safely).',
  },
  {
    id: 'verb-kaeru',
    word: { jp: 'かえる', romaji: 'kaeru', gloss: 'return' },
    reading: 'かえる',
    meanings: ['to return', 'to go home'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HLL', // 帰る drops after か
    examples: [
      {
        id: 'kaeru-ex-1',
        chunks: [
          { jp: 'うち', romaji: 'uchi', gloss: 'home', pos: 'noun' },
          { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
          { jp: 'かえります', romaji: 'kaerimasu', gloss: 'return', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I go home.',
        fullRomaji: 'uchi ni kaerimasu.',
        register: 'polite',
      },
    ],
    related: ['いく', 'くる'],
    tags: ['movement', 'godan'],
    culturalNote: 'かえる specifically means returning to one\'s home/base. When arriving home, Japanese say ただいま (I\'m back), and family responds おかえり (welcome back). This ritual reinforces the importance of home in Japanese culture.',
  },

  // Eating/drinking
  {
    id: 'verb-taberu',
    word: { jp: 'たべる', romaji: 'taberu', gloss: 'eat' },
    reading: 'たべる',
    meanings: ['to eat'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH', // 食べる is flat (0)
    examples: [
      {
        id: 'taberu-ex-1',
        chunks: [
          { jp: 'ごはん', romaji: 'gohan', gloss: 'rice/meal', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'たべます', romaji: 'tabemasu', gloss: 'eat', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I eat rice/a meal.',
        fullRomaji: 'gohan wo tabemasu.',
        register: 'polite',
      },
    ],
    related: ['のむ'],
    tags: ['daily', 'ichidan'],
    culturalNote: 'Before eating, Japanese say いただきます (I humbly receive) and after, ごちそうさまでした (thank you for the meal). Using たべる with strangers may be too direct; めしあがる (honorific) or いただく (humble) are more polite alternatives.',
  },
  {
    id: 'verb-nomu',
    word: { jp: 'のむ', romaji: 'nomu', gloss: 'drink' },
    reading: 'のむ',
    meanings: ['to drink'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL', // 飲む drops after の
    examples: [
      {
        id: 'nomu-ex-1',
        chunks: [
          { jp: 'みず', romaji: 'mizu', gloss: 'water', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'のみます', romaji: 'nomimasu', gloss: 'drink', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I drink water.',
        fullRomaji: 'mizu wo nomimasu.',
        register: 'polite',
      },
    ],
    related: ['たべる'],
    tags: ['daily', 'godan'],
    culturalNote: 'In Japan, drinking (のむ) socially is important for business relationships. The ritual 乾杯 (kanpai - cheers) is always done before drinking. Also, it\'s polite to pour drinks for others rather than yourself.',
  },

  // Basic actions
  {
    id: 'verb-miru',
    word: { jp: 'みる', romaji: 'miru', gloss: 'see/watch' },
    reading: 'みる',
    meanings: ['to see', 'to watch', 'to look at'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'HL', // 見る drops after み
    examples: [
      {
        id: 'miru-ex-1',
        chunks: [
          { jp: 'テレビ', romaji: 'terebi', gloss: 'TV', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'みます', romaji: 'mimasu', gloss: 'watch', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I watch TV.',
        fullRomaji: 'terebi wo mimasu.',
        register: 'polite',
      },
    ],
    related: ['きく'],
    tags: ['perception', 'ichidan'],
    culturalNote: 'みる covers both "see" and "watch" - context determines meaning. The て-form (みて) is common in requests. The pattern 〜てみる means "try doing something" (literally "do and see").',
  },
  {
    id: 'verb-kiku',
    word: { jp: 'きく', romaji: 'kiku', gloss: 'hear/listen/ask' },
    reading: 'きく',
    meanings: ['to hear', 'to listen', 'to ask'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    examples: [
      {
        id: 'kiku-ex-1',
        chunks: [
          { jp: 'おんがく', romaji: 'ongaku', gloss: 'music', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'ききます', romaji: 'kikimasu', gloss: 'listen', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I listen to music.',
        fullRomaji: 'ongaku wo kikimasu.',
        register: 'polite',
      },
    ],
    related: ['みる'],
    tags: ['perception', 'godan'],
    culturalNote: 'きく has three distinct meanings: to hear (passive), to listen (active), and to ask. Context makes it clear. In polite speech, うかがう is the humble form for "ask." The kanji 聞く is used for hearing/listening, while 訊く is for asking.',
  },
  {
    id: 'verb-yomu',
    word: { jp: 'よむ', romaji: 'yomu', gloss: 'read' },
    reading: 'よむ',
    meanings: ['to read'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    examples: [
      {
        id: 'yomu-ex-1',
        chunks: [
          { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'よみます', romaji: 'yomimasu', gloss: 'read', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I read a book.',
        fullRomaji: 'hon wo yomimasu.',
        register: 'polite',
      },
    ],
    related: ['かく'],
    tags: ['study', 'godan'],
  },
  {
    id: 'verb-kaku',
    word: { jp: 'かく', romaji: 'kaku', gloss: 'write' },
    reading: 'かく',
    meanings: ['to write'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    examples: [
      {
        id: 'kaku-ex-1',
        chunks: [
          { jp: 'てがみ', romaji: 'tegami', gloss: 'letter', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'かきます', romaji: 'kakimasu', gloss: 'write', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I write a letter.',
        fullRomaji: 'tegami wo kakimasu.',
        register: 'polite',
      },
    ],
    related: ['よむ'],
    tags: ['study', 'godan'],
  },
  {
    id: 'verb-hanasu',
    word: { jp: 'はなす', romaji: 'hanasu', gloss: 'speak' },
    reading: 'はなす',
    meanings: ['to speak', 'to talk'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    examples: [
      {
        id: 'hanasu-ex-1',
        chunks: [
          { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
          { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
          { jp: 'はなします', romaji: 'hanashimasu', gloss: 'speak', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I speak Japanese.',
        fullRomaji: 'nihongo wo hanashimasu.',
        register: 'polite',
      },
    ],
    related: ['きく'],
    tags: ['communication', 'godan'],
    culturalNote: 'はなす refers to the act of speaking or talking. For important conversations, Japanese often prefer indirect communication styles. おしゃべりする (to chat) is more casual. 話し合う (hanashiau) means to discuss/negotiate.',
  },

  // Existence verbs
  {
    id: 'verb-aru',
    word: { jp: 'ある', romaji: 'aru', gloss: 'exist (inanimate)' },
    reading: 'ある',
    meanings: ['to exist', 'to be (inanimate)', 'to have'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    examples: [
      {
        id: 'aru-ex-1',
        chunks: [
          { jp: 'つくえ', romaji: 'tsukue', gloss: 'desk', pos: 'noun' },
          { jp: 'の', romaji: 'no', gloss: "'s", pos: 'particle' },
          { jp: 'うえ', romaji: 'ue', gloss: 'on top', pos: 'noun' },
          { jp: 'に', romaji: 'ni', gloss: 'AT', pos: 'particle' },
          { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
          { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
          { jp: 'あります', romaji: 'arimasu', gloss: 'exists', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'There is a book on the desk.',
        fullRomaji: 'tsukue no ue ni hon ga arimasu.',
        register: 'polite',
      },
    ],
    related: ['いる'],
    tags: ['existence', 'godan'],
    culturalNote: 'ある is strictly for inanimate objects and abstract concepts. Using ある for people/animals is grammatically incorrect. The negative あriません has an irregular plain form: ない (not あらない). ある also means "to have" when possession is implied.',
  },
  {
    id: 'verb-iru',
    word: { jp: 'いる', romaji: 'iru', gloss: 'exist (animate)' },
    reading: 'いる',
    meanings: ['to exist', 'to be (animate)'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    examples: [
      {
        id: 'iru-ex-1',
        chunks: [
          { jp: 'へや', romaji: 'heya', gloss: 'room', pos: 'noun' },
          { jp: 'に', romaji: 'ni', gloss: 'IN', pos: 'particle' },
          { jp: 'ねこ', romaji: 'neko', gloss: 'cat', pos: 'noun' },
          { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
          { jp: 'います', romaji: 'imasu', gloss: 'exists', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'There is a cat in the room.',
        fullRomaji: 'heya ni neko ga imasu.',
        register: 'polite',
      },
    ],
    related: ['ある'],
    tags: ['existence', 'ichidan'],
    culturalNote: 'いる is for animate beings: people, animals, and even insects. Some border cases: robots and AI-characters in stories often use いる. Plants use ある. The ている form (progressive) uses this いる - knowing the difference is essential for natural Japanese.',
  },

  // する verbs
  {
    id: 'verb-suru',
    word: { jp: 'する', romaji: 'suru', gloss: 'do' },
    reading: 'する',
    meanings: ['to do'],
    partOfSpeech: 'verb (irregular)',
    level: 'N5',
    pitchAccent: 'LH',
    examples: [
      {
        id: 'suru-ex-1',
        chunks: [
          { jp: 'べんきょう', romaji: 'benkyou', gloss: 'study', pos: 'noun' },
          { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
          { jp: '。', romaji: '.', pos: 'punct' },
        ],
        english: 'I study.',
        fullRomaji: 'benkyou shimasu.',
        register: 'polite',
      },
    ],
    related: [],
    tags: ['action', 'irregular'],
    culturalNote: 'する is one of two irregular verbs and extremely versatile. Many nouns become verbs by adding する: べんきょうする (to study), でんわする (to call). It\'s also used for decisions (にする: "I\'ll have...") and sensory descriptions (においがする: it smells).',
  },

  // Additional essential N5 verbs
  // Writing/Reading
  {
    id: 'verb-kaku',
    word: { jp: 'かく', romaji: 'kaku', gloss: 'write' },
    reading: 'かく',
    meanings: ['to write', 'to draw'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-yomu',
    word: { jp: 'よむ', romaji: 'yomu', gloss: 'read' },
    reading: 'よむ',
    meanings: ['to read'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },

  // Daily activities
  {
    id: 'verb-okiru',
    word: { jp: 'おきる', romaji: 'okiru', gloss: 'wake up' },
    reading: 'おきる',
    meanings: ['to wake up', 'to get up'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['daily', 'ichidan'],
    culturalNote: 'Japanese often ask はやおき？(early riser?) as a conversation topic. Morning routines are important in Japanese culture, and students/workers who oversleep are seen as irresponsible.',
  },
  {
    id: 'verb-neru',
    word: { jp: 'ねる', romaji: 'neru', gloss: 'sleep' },
    reading: 'ねる',
    meanings: ['to sleep', 'to go to bed'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['daily', 'ichidan'],
  },
  {
    id: 'verb-aruku',
    word: { jp: 'あるく', romaji: 'aruku', gloss: 'walk' },
    reading: 'あるく',
    meanings: ['to walk'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['movement', 'godan'],
  },
  {
    id: 'verb-hashiru',
    word: { jp: 'はしる', romaji: 'hashiru', gloss: 'run' },
    reading: 'はしる',
    meanings: ['to run'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['movement', 'godan'],
  },
  {
    id: 'verb-oyogu',
    word: { jp: 'およぐ', romaji: 'oyogu', gloss: 'swim' },
    reading: 'およぐ',
    meanings: ['to swim'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-asobu',
    word: { jp: 'あそぶ', romaji: 'asobu', gloss: 'play' },
    reading: 'あそぶ',
    meanings: ['to play', 'to have fun'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-hataraku',
    word: { jp: 'はたらく', romaji: 'hataraku', gloss: 'work' },
    reading: 'はたらく',
    meanings: ['to work'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHHH',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-yasumu',
    word: { jp: 'やすむ', romaji: 'yasumu', gloss: 'rest' },
    reading: 'やすむ',
    meanings: ['to rest', 'to take a day off'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },

  // Shopping/Money
  {
    id: 'verb-kau',
    word: { jp: 'かう', romaji: 'kau', gloss: 'buy' },
    reading: 'かう',
    meanings: ['to buy'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['shopping', 'godan'],
  },
  {
    id: 'verb-uru',
    word: { jp: 'うる', romaji: 'uru', gloss: 'sell' },
    reading: 'うる',
    meanings: ['to sell'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['shopping', 'godan'],
  },

  // Learning
  {
    id: 'verb-narau',
    word: { jp: 'ならう', romaji: 'narau', gloss: 'learn' },
    reading: 'ならう',
    meanings: ['to learn', 'to take lessons'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['learning', 'godan'],
  },
  {
    id: 'verb-oshieru',
    word: { jp: 'おしえる', romaji: 'oshieru', gloss: 'teach' },
    reading: 'おしえる',
    meanings: ['to teach', 'to tell'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHHH',
    examples: [],
    tags: ['learning', 'ichidan'],
  },
  {
    id: 'verb-wakaru',
    word: { jp: 'わかる', romaji: 'wakaru', gloss: 'understand' },
    reading: 'わかる',
    meanings: ['to understand', 'to know'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['cognitive', 'godan'],
  },
  {
    id: 'verb-omou',
    word: { jp: 'おもう', romaji: 'omou', gloss: 'think' },
    reading: 'おもう',
    meanings: ['to think', 'to feel'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['cognitive', 'godan'],
  },
  {
    id: 'verb-shiru',
    word: { jp: 'しる', romaji: 'shiru', gloss: 'know' },
    reading: 'しる',
    meanings: ['to know', 'to learn'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['cognitive', 'godan'],
  },

  // Giving/Receiving
  {
    id: 'verb-ageru',
    word: { jp: 'あげる', romaji: 'ageru', gloss: 'give' },
    reading: 'あげる',
    meanings: ['to give', 'to raise'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['giving', 'ichidan'],
    culturalNote: 'Gift-giving (and verb choice) is complex in Japanese. あげる is used when giving to equals/subordinates. For superiors, use さしあげる (humble). The て-form あげる shows doing something FOR someone - a common and important pattern.',
  },
  {
    id: 'verb-morau',
    word: { jp: 'もらう', romaji: 'morau', gloss: 'receive' },
    reading: 'もらう',
    meanings: ['to receive', 'to get'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['receiving', 'godan'],
    culturalNote: 'もらう shows receiving from the speaker\'s perspective. For superiors, use いただく (humble). The て-form もらう means getting someone to do something for you - essential for polite requests like 手伝ってもらえますか？(Could you help me?)',
  },
  {
    id: 'verb-kureru',
    word: { jp: 'くれる', romaji: 'kureru', gloss: 'give (to me)' },
    reading: 'くれる',
    meanings: ['to give (to me/us)'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['giving', 'ichidan'],
    culturalNote: 'くれる is special - it\'s used ONLY when someone gives to the speaker (or the speaker\'s in-group). It implies gratitude. くださる is the honorific version. The trio あげる/もらう/くれる is fundamental to Japanese social expression.',
  },

  // Opening/Closing
  {
    id: 'verb-akeru',
    word: { jp: 'あける', romaji: 'akeru', gloss: 'open' },
    reading: 'あける',
    meanings: ['to open'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'ichidan'],
  },
  {
    id: 'verb-shimeru',
    word: { jp: 'しめる', romaji: 'shimeru', gloss: 'close' },
    reading: 'しめる',
    meanings: ['to close', 'to shut'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'ichidan'],
  },

  // Enter/Exit
  {
    id: 'verb-hairu',
    word: { jp: 'はいる', romaji: 'hairu', gloss: 'enter' },
    reading: 'はいる',
    meanings: ['to enter', 'to go in'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['movement', 'godan'],
  },
  {
    id: 'verb-deru',
    word: { jp: 'でる', romaji: 'deru', gloss: 'exit' },
    reading: 'でる',
    meanings: ['to exit', 'to leave', 'to appear'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['movement', 'ichidan'],
  },

  // Waiting/Meeting
  {
    id: 'verb-matsu',
    word: { jp: 'まつ', romaji: 'matsu', gloss: 'wait' },
    reading: 'まつ',
    meanings: ['to wait'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
    culturalNote: 'Punctuality is extremely important in Japan. まつ (waiting) is taken seriously - arriving late is very rude. おまたせしました (Sorry for making you wait) is commonly said even when arriving on time. Train delays are announced with sincere apologies.',
  },
  {
    id: 'verb-au',
    word: { jp: 'あう', romaji: 'au', gloss: 'meet' },
    reading: 'あう',
    meanings: ['to meet'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LH',
    examples: [],
    tags: ['social', 'godan'],
  },

  // Wearing
  {
    id: 'verb-kiru',
    word: { jp: 'きる', romaji: 'kiru', gloss: 'wear' },
    reading: 'きる',
    meanings: ['to wear (upper body)'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['clothing', 'ichidan'],
  },
  {
    id: 'verb-haku',
    word: { jp: 'はく', romaji: 'haku', gloss: 'wear (lower)' },
    reading: 'はく',
    meanings: ['to wear (lower body/shoes)'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['clothing', 'godan'],
  },
  {
    id: 'verb-kaburu',
    word: { jp: 'かぶる', romaji: 'kaburu', gloss: 'wear (head)' },
    reading: 'かぶる',
    meanings: ['to wear (on head)'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['clothing', 'godan'],
  },

  // Standing/Sitting
  {
    id: 'verb-tatsu',
    word: { jp: 'たつ', romaji: 'tatsu', gloss: 'stand' },
    reading: 'たつ',
    meanings: ['to stand'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['position', 'godan'],
  },
  {
    id: 'verb-suwaru',
    word: { jp: 'すわる', romaji: 'suwaru', gloss: 'sit' },
    reading: 'すわる',
    meanings: ['to sit'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['position', 'godan'],
  },

  // Turn on/off
  {
    id: 'verb-tsukeru',
    word: { jp: 'つける', romaji: 'tsukeru', gloss: 'turn on' },
    reading: 'つける',
    meanings: ['to turn on', 'to attach'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'ichidan'],
  },
  {
    id: 'verb-kesu',
    word: { jp: 'けす', romaji: 'kesu', gloss: 'turn off' },
    reading: 'けす',
    meanings: ['to turn off', 'to erase'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },

  // Taking/Holding
  {
    id: 'verb-toru',
    word: { jp: 'とる', romaji: 'toru', gloss: 'take' },
    reading: 'とる',
    meanings: ['to take', 'to get'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-motsu',
    word: { jp: 'もつ', romaji: 'motsu', gloss: 'hold' },
    reading: 'もつ',
    meanings: ['to hold', 'to have'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },

  // Calling/Using
  {
    id: 'verb-yobu',
    word: { jp: 'よぶ', romaji: 'yobu', gloss: 'call' },
    reading: 'よぶ',
    meanings: ['to call', 'to invite'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['communication', 'godan'],
  },
  {
    id: 'verb-tsukau',
    word: { jp: 'つかう', romaji: 'tsukau', gloss: 'use' },
    reading: 'つかう',
    meanings: ['to use'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },

  // Finishing/Beginning
  {
    id: 'verb-owaru',
    word: { jp: 'おわる', romaji: 'owaru', gloss: 'end' },
    reading: 'おわる',
    meanings: ['to end', 'to finish'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-hajimeru',
    word: { jp: 'はじめる', romaji: 'hajimeru', gloss: 'begin' },
    reading: 'はじめる',
    meanings: ['to begin', 'to start'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHHH',
    examples: [],
    tags: ['action', 'ichidan'],
  },

  // Other common verbs
  {
    id: 'verb-noru',
    word: { jp: 'のる', romaji: 'noru', gloss: 'ride' },
    reading: 'のる',
    meanings: ['to ride', 'to get on'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['transport', 'godan'],
  },
  {
    id: 'verb-oriru',
    word: { jp: 'おりる', romaji: 'oriru', gloss: 'get off' },
    reading: 'おりる',
    meanings: ['to get off', 'to descend'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['transport', 'ichidan'],
  },
  {
    id: 'verb-dasu',
    word: { jp: 'だす', romaji: 'dasu', gloss: 'take out' },
    reading: 'だす',
    meanings: ['to take out', 'to put out', 'to send'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-ireru',
    word: { jp: 'いれる', romaji: 'ireru', gloss: 'put in' },
    reading: 'いれる',
    meanings: ['to put in', 'to insert'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'ichidan'],
  },
  {
    id: 'verb-dekiru',
    word: { jp: 'できる', romaji: 'dekiru', gloss: 'can do' },
    reading: 'できる',
    meanings: ['to be able to', 'can do'],
    partOfSpeech: 'verb (ichidan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['potential', 'ichidan'],
  },
  {
    id: 'verb-tomaru',
    word: { jp: 'とまる', romaji: 'tomaru', gloss: 'stop' },
    reading: 'とまる',
    meanings: ['to stop', 'to stay'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['movement', 'godan'],
  },
  {
    id: 'verb-narabu',
    word: { jp: 'ならぶ', romaji: 'narabu', gloss: 'line up' },
    reading: 'ならぶ',
    meanings: ['to line up', 'to stand in line'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'LHH',
    examples: [],
    tags: ['action', 'godan'],
  },
  {
    id: 'verb-furu',
    word: { jp: 'ふる', romaji: 'furu', gloss: 'fall (rain)' },
    reading: 'ふる',
    meanings: ['to fall (rain, snow)'],
    partOfSpeech: 'verb (godan)',
    level: 'N5',
    pitchAccent: 'HL',
    examples: [],
    tags: ['weather', 'godan'],
  },
];

// Verb conjugation grammar point (polite forms)
export const politeVerbForms: GrammarPoint = {
  id: 'gram-masu-form',
  title: 'Polite Form (ます form)',
  pattern: [
    { jp: '〜ます', romaji: '~masu', gloss: 'polite present/future' },
  ],
  patternRomaji: '~masu',
  explanation: `The ます (masu) form is the polite present/future tense. It\'s used in formal situations and is the "default" form for learners.

**Formation:**
- **Ichidan verbs (る verbs):** Drop る, add ます
  - たべ**る** → たべ**ます** (eat)
  - み**る** → み**ます** (see)

- **Godan verbs (う verbs):** Change final う sound to い sound, add ます
  - いく (iku) → いき**ます** (go) - く → き
  - のむ (nomu) → のみ**ます** (drink) - む → み
  - はなす (hanasu) → はなし**ます** (speak) - す → し

- **Irregular verbs:**
  - する → し**ます** (do)
  - くる → き**ます** (come)`,
  formation: [
    'Ichidan: Stem + ます',
    'Godan: Change final kana to い-row + ます',
    'する → します',
    'くる → きます',
  ],
  level: 'N5',
  examples: [
    {
      id: 'masu-ex-1',
      chunks: [
        { jp: 'まいにち', romaji: 'mainichi', gloss: 'every day', pos: 'adverb' },
        { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'べんきょう', romaji: 'benkyou', gloss: 'study', pos: 'noun' },
        { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I study Japanese every day.',
      fullRomaji: 'mainichi nihongo wo benkyou shimasu.',
      register: 'polite',
    },
    {
      id: 'masu-ex-2',
      chunks: [
        { jp: 'あした', romaji: 'ashita', gloss: 'tomorrow', pos: 'noun' },
        { jp: 'とうきょう', romaji: 'toukyou', gloss: 'Tokyo', pos: 'noun' },
        { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
        { jp: 'いきます', romaji: 'ikimasu', gloss: 'go', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I will go to Tokyo tomorrow.',
      fullRomaji: 'ashita toukyou ni ikimasu.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Forgetting that ます also covers future tense',
    'Irregular conjugation of する and くる',
    'Godan verb stem changes (く→き, む→み, etc.)',
  ],
  greekLens: {
    greekConcept: 'Present/Future Indicative + Register',
    explanation: 'Japanese ます form combines tense (present/future) with register (polite). Greek verbs encode tense morphologically but politeness is conveyed through vocabulary and syntax rather than verb forms.',
    greekExample: 'γράφω (I write) vs Japanese かきます - both present, but Japanese marks politeness',
    similarities: [
      'Both mark present/future tense',
      'Both use verb endings for conjugation',
    ],
    differences: [
      'Greek lacks dedicated polite verb forms',
      'Japanese ます covers both present and future',
      'Greek distinguishes aspect more prominently',
    ],
  },
  related: ['masen', 'mashita', 'masendeshita'],
  tags: ['conjugation', 'polite', 'essential'],
};

// Negative polite form
export const negativePoliteForm: GrammarPoint = {
  id: 'gram-masen-form',
  title: 'Polite Negative (ません form)',
  pattern: [
    { jp: '〜ません', romaji: '~masen', gloss: 'polite negative' },
  ],
  patternRomaji: '~masen',
  explanation: `The ません (masen) form is the polite negative. Simply replace ます with ません.

**Formation:**
- たべます → たべ**ません** (don't eat)
- いきます → いき**ません** (don't go)
- します → し**ません** (don't do)
- きます → き**ません** (don't come)`,
  formation: [
    'Remove ます, add ません',
  ],
  level: 'N5',
  examples: [
    {
      id: 'masen-ex-1',
      chunks: [
        { jp: 'にく', romaji: 'niku', gloss: 'meat', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'たべません', romaji: 'tabemasen', gloss: "don't eat", pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: "I don't eat meat.",
      fullRomaji: 'niku wo tabemasen.',
      register: 'polite',
    },
    {
      id: 'masen-ex-2',
      chunks: [
        { jp: 'おさけ', romaji: 'osake', gloss: 'alcohol', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'のみません', romaji: 'nomimasen', gloss: "don't drink", pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: "I don't drink alcohol.",
      fullRomaji: 'osake wo nomimasen.',
      register: 'polite',
    },
  ],
  commonMistakes: [
    'Using ないです instead (also correct but different style)',
  ],
  related: ['masu-form'],
  tags: ['conjugation', 'polite', 'negative'],
};

// Past polite form
export const pastPoliteForm: GrammarPoint = {
  id: 'gram-mashita-form',
  title: 'Polite Past (ました form)',
  pattern: [
    { jp: '〜ました', romaji: '~mashita', gloss: 'polite past' },
  ],
  patternRomaji: '~mashita',
  explanation: `The ました (mashita) form is the polite past tense. Replace ます with ました.

**Formation:**
- たべます → たべ**ました** (ate)
- いきます → いき**ました** (went)
- します → し**ました** (did)
- きます → き**ました** (came)`,
  formation: [
    'Remove ます, add ました',
  ],
  level: 'N5',
  examples: [
    {
      id: 'mashita-ex-1',
      chunks: [
        { jp: 'きのう', romaji: 'kinou', gloss: 'yesterday', pos: 'noun' },
        { jp: 'えいが', romaji: 'eiga', gloss: 'movie', pos: 'noun' },
        { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
        { jp: 'みました', romaji: 'mimashita', gloss: 'watched', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I watched a movie yesterday.',
      fullRomaji: 'kinou eiga wo mimashita.',
      register: 'polite',
    },
    {
      id: 'mashita-ex-2',
      chunks: [
        { jp: 'せんしゅう', romaji: 'senshuu', gloss: 'last week', pos: 'noun' },
        { jp: 'にほん', romaji: 'nihon', gloss: 'Japan', pos: 'noun' },
        { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
        { jp: 'いきました', romaji: 'ikimashita', gloss: 'went', pos: 'verb' },
        { jp: '。', romaji: '.', pos: 'punct' },
      ],
      english: 'I went to Japan last week.',
      fullRomaji: 'senshuu nihon ni ikimashita.',
      register: 'polite',
    },
  ],
  greekLens: {
    greekConcept: 'Aorist Indicative',
    explanation: 'Japanese ました corresponds to Greek aorist for completed past actions. Both express simple past without emphasis on duration or ongoing nature.',
    similarities: [
      'Both mark completed past actions',
      'Both are the "default" past tense',
    ],
    differences: [
      'Greek aorist has aspectual implications (punctiliar)',
      'Japanese past doesn\'t distinguish aspect as clearly',
    ],
  },
  related: ['masu-form', 'masen-form'],
  tags: ['conjugation', 'polite', 'past'],
};

// Export all verb-related content
export const verbContent = {
  vocabulary: basicVerbs,
  grammar: [politeVerbForms, negativePoliteForm, pastPoliteForm],
};
