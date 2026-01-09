/**
 * N5 Particles Content - Core Japanese particles with Greek lens mappings
 */

import { Particle, JapaneseSentence } from '@/types/content';

export const coreParticles: Particle[] = [
  // は (wa) - Topic marker
  {
    id: 'particle-wa',
    particle: 'は',
    romaji: 'wa',
    coreMeaning: 'Topic marker - marks what the sentence is "about"',
    usages: [
      {
        description: 'Marks the topic of the sentence - the thing being discussed or contrasted',
        examples: [
          {
            id: 'wa-ex-1',
            chunks: [
              { jp: 'わたし', romaji: 'watashi', gloss: 'I', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
              { jp: 'がくせい', romaji: 'gakusei', gloss: 'student', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'am/is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I am a student. (As for me, I am a student)',
            fullRomaji: 'watashi wa gakusei desu.',
            register: 'polite',
          },
          {
            id: 'wa-ex-2',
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
            id: 'wa-ex-3',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
              { jp: 'むずかしい', romaji: 'muzukashii', gloss: 'difficult', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Japanese is difficult.',
            fullRomaji: 'nihongo wa muzukashii desu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Used for contrast - implying "but/however"',
        examples: [
          {
            id: 'wa-contrast-1',
            chunks: [
              { jp: 'さかな', romaji: 'sakana', gloss: 'fish', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC (contrast)', pos: 'particle' },
              { jp: 'たべます', romaji: 'tabemasu', gloss: 'eat', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Fish, I (do) eat. (implying: but not other things)',
            fullRomaji: 'sakana wa tabemasu.',
            register: 'polite',
            notes: 'The は here creates contrast - "Fish I eat (but maybe not meat)"',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Fronting / Topic-prominence',
      explanation: 'Like Greek fronting for emphasis, は marks what the speaker wants to highlight as the topic. In Greek, fronted elements gain prominence; Japanese は grammaticalizes this. The topic is often what would be fronted in Greek for discourse purposes.',
      greekExample: 'ὁ δὲ Ἰησοῦς... (And Jesus... - Jesus fronted as topic)',
      similarities: [
        'Both move important elements to a prominent position',
        'Both can signal contrast with previous discourse',
        'Both indicate "this is what we\'re talking about now"',
      ],
      differences: [
        'Greek uses word order; Japanese uses a dedicated particle',
        'は is obligatory for topics; Greek fronting is optional emphasis',
        'Japanese topics can be grammatically anything; Greek maintains case',
      ],
    },
    comparisons: [
      {
        particle: 'が',
        difference: 'は marks known/contrastive topics; が marks new/exhaustive subjects. は = "As for X..." vs が = "X is the one that..."',
        examples: [
          {
            id: 'wa-ga-compare-1',
            chunks: [
              { jp: 'だれ', romaji: 'dare', gloss: 'who', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'きました', romaji: 'kimashita', gloss: 'came', pos: 'verb' },
              { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Who came? (asking to identify the subject)',
            fullRomaji: 'dare ga kimashita ka.',
            register: 'polite',
          },
        ],
      },
    ],
    level: 'N5',
  },

  // が (ga) - Subject marker
  {
    id: 'particle-ga',
    particle: 'が',
    romaji: 'ga',
    coreMeaning: 'Subject marker - identifies the grammatical subject, often new or exhaustive information',
    usages: [
      {
        description: 'Marks the subject, especially when introducing new information',
        examples: [
          {
            id: 'ga-ex-1',
            chunks: [
              { jp: 'あめ', romaji: 'ame', gloss: 'rain', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'ふって', romaji: 'futte', gloss: 'falling', pos: 'verb' },
              { jp: 'います', romaji: 'imasu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Rain is falling. / It\'s raining.',
            fullRomaji: 'ame ga futte imasu.',
            register: 'polite',
          },
          {
            id: 'ga-ex-2',
            chunks: [
              { jp: 'ねこ', romaji: 'neko', gloss: 'cat', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'います', romaji: 'imasu', gloss: 'exists', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'There is a cat.',
            fullRomaji: 'neko ga imasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Exhaustive listing - "X is the one that..."',
        examples: [
          {
            id: 'ga-exhaust-1',
            chunks: [
              { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ (exclusive)', pos: 'particle' },
              { jp: 'いい', romaji: 'ii', gloss: 'good', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'THIS is the good one. (not the others)',
            fullRomaji: 'kore ga ii desu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'With certain predicates (すき、わかる、できる、ある/いる)',
        examples: [
          {
            id: 'ga-suki-1',
            chunks: [
              { jp: 'すし', romaji: 'sushi', gloss: 'sushi', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'すき', romaji: 'suki', gloss: 'liked', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I like sushi. (lit: Sushi is liked)',
            fullRomaji: 'sushi ga suki desu.',
            register: 'polite',
            notes: 'The thing liked takes が, not を',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Nominative case / Focus-prominence',
      explanation: 'が functions similarly to the Greek nominative in marking the grammatical subject. However, が often emphasizes NEW information or exhaustive identification, similar to how Greek might use focus constructions or cleft sentences.',
      greekExample: 'τίς ἐστιν οὗτος; (Who is this one?) - Identifying focus',
      similarities: [
        'Both mark the grammatical subject',
        'Both can indicate focus or emphasis',
        'Both contrast with topic/theme constructions',
      ],
      differences: [
        'Greek nominative is morphological; が is a particle',
        'Japanese が often implies exclusivity; Greek nominative doesn\'t',
        'Japanese can drop が for known subjects; Greek morphology remains',
      ],
    },
    level: 'N5',
  },

  // を (wo/o) - Object marker
  {
    id: 'particle-wo',
    particle: 'を',
    romaji: 'wo',
    coreMeaning: 'Direct object marker - marks what receives the action',
    usages: [
      {
        description: 'Marks the direct object of a transitive verb',
        examples: [
          {
            id: 'wo-ex-1',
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
          {
            id: 'wo-ex-2',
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
          {
            id: 'wo-ex-3',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'べんきょう', romaji: 'benkyou', gloss: 'study', pos: 'noun' },
              { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I study Japanese.',
            fullRomaji: 'nihongo wo benkyou shimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks point of departure or path traversed',
        examples: [
          {
            id: 'wo-path-1',
            chunks: [
              { jp: 'みち', romaji: 'michi', gloss: 'road', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'PATH', pos: 'particle' },
              { jp: 'あるきます', romaji: 'arukimasu', gloss: 'walk', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I walk along the road.',
            fullRomaji: 'michi wo arukimasu.',
            register: 'polite',
            notes: 'を marks the path, not a direct object',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Accusative case',
      explanation: 'を directly corresponds to the Greek accusative case for direct objects. Both mark what receives or undergoes the action of the verb. The path/motion usage also parallels Greek accusative of extent.',
      greekExample: 'ἔφαγον τὸν ἄρτον (I ate the bread) - τὸν ἄρτον is accusative',
      similarities: [
        'Both mark direct objects of transitive verbs',
        'Both can mark extent/path of motion',
        'Both are fundamental to expressing "what is affected"',
      ],
      differences: [
        'Greek accusative is morphological; を is a particle',
        'Greek accusative has more functions (duration, direction)',
        'を pronunciation has weakened (often "o" not "wo")',
      ],
    },
    level: 'N5',
  },

  // に (ni) - Direction/Location/Time marker
  {
    id: 'particle-ni',
    particle: 'に',
    romaji: 'ni',
    coreMeaning: 'Goal/location/time marker - where, when, to whom',
    usages: [
      {
        description: 'Marks destination or direction (with movement verbs)',
        examples: [
          {
            id: 'ni-dir-1',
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
          {
            id: 'ni-dir-2',
            chunks: [
              { jp: 'にほん', romaji: 'nihon', gloss: 'Japan', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
              { jp: 'きます', romaji: 'kimasu', gloss: 'come', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I come to Japan.',
            fullRomaji: 'nihon ni kimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks location of existence (with ある/いる)',
        examples: [
          {
            id: 'ni-loc-1',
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
      },
      {
        description: 'Marks specific time',
        examples: [
          {
            id: 'ni-time-1',
            chunks: [
              { jp: 'しちじ', romaji: 'shichiji', gloss: '7 o\'clock', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'AT', pos: 'particle' },
              { jp: 'おきます', romaji: 'okimasu', gloss: 'wake up', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I wake up at 7 o\'clock.',
            fullRomaji: 'shichiji ni okimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks indirect object (recipient)',
        examples: [
          {
            id: 'ni-io-1',
            chunks: [
              { jp: 'ともだち', romaji: 'tomodachi', gloss: 'friend', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
              { jp: 'てがみ', romaji: 'tegami', gloss: 'letter', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'かきます', romaji: 'kakimasu', gloss: 'write', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I write a letter to my friend.',
            fullRomaji: 'tomodachi ni tegami wo kakimasu.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'εἰς + accusative / ἐν + dative / Dative of indirect object',
      explanation: 'に covers multiple Greek constructions: εἰς+acc for direction, ἐν+dat for location, and the dative case for indirect objects. Context determines which Greek construction parallels each に usage.',
      greekExample: 'ἔρχομαι εἰς τὴν πόλιν (I come to the city) = まちにきます',
      similarities: [
        'Direction: に ≈ εἰς + accusative',
        'Location: に ≈ ἐν + dative',
        'Recipient: に ≈ dative of indirect object',
        'Time: に ≈ temporal dative',
      ],
      differences: [
        'Greek uses different prepositions/cases; Japanese uses one particle',
        'Japanese に is more economical but requires context',
        'Greek location/direction distinction is morphological',
      ],
    },
    level: 'N5',
  },

  // で (de) - Means/Location of action marker
  {
    id: 'particle-de',
    particle: 'で',
    romaji: 'de',
    coreMeaning: 'Marks means, location of activity, or scope',
    usages: [
      {
        description: 'Marks the means or instrument used',
        examples: [
          {
            id: 'de-means-1',
            chunks: [
              { jp: 'はし', romaji: 'hashi', gloss: 'chopsticks', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'WITH', pos: 'particle' },
              { jp: 'たべます', romaji: 'tabemasu', gloss: 'eat', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I eat with chopsticks.',
            fullRomaji: 'hashi de tabemasu.',
            register: 'polite',
          },
          {
            id: 'de-means-2',
            chunks: [
              { jp: 'でんしゃ', romaji: 'densha', gloss: 'train', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'BY', pos: 'particle' },
              { jp: 'いきます', romaji: 'ikimasu', gloss: 'go', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I go by train.',
            fullRomaji: 'densha de ikimasu.',
            register: 'polite',
          },
          {
            id: 'de-means-3',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'IN', pos: 'particle' },
              { jp: 'はなします', romaji: 'hanashimasu', gloss: 'speak', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I speak in Japanese.',
            fullRomaji: 'nihongo de hanashimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks location where action takes place',
        examples: [
          {
            id: 'de-loc-1',
            chunks: [
              { jp: 'としょかん', romaji: 'toshokan', gloss: 'library', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'AT', pos: 'particle' },
              { jp: 'べんきょう', romaji: 'benkyou', gloss: 'study', pos: 'noun' },
              { jp: 'します', romaji: 'shimasu', gloss: 'do', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I study at the library.',
            fullRomaji: 'toshokan de benkyou shimasu.',
            register: 'polite',
          },
          {
            id: 'de-loc-2',
            chunks: [
              { jp: 'レストラン', romaji: 'resutoran', gloss: 'restaurant', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'AT', pos: 'particle' },
              { jp: 'たべます', romaji: 'tabemasu', gloss: 'eat', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I eat at a restaurant.',
            fullRomaji: 'resutoran de tabemasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks material or cause',
        examples: [
          {
            id: 'de-material-1',
            chunks: [
              { jp: 'き', romaji: 'ki', gloss: 'wood', pos: 'noun' },
              { jp: 'で', romaji: 'de', gloss: 'FROM', pos: 'particle' },
              { jp: 'つくります', romaji: 'tsukurimasu', gloss: 'make', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I make it from wood.',
            fullRomaji: 'ki de tsukurimasu.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Instrumental dative / ἐν + dative',
      explanation: 'で corresponds to the Greek instrumental dative ("by means of") and locative ἐν+dative for location of action. The instrumental use is particularly close to how Greek uses the dative without a preposition for means.',
      greekExample: 'γράφω καλάμῳ (I write with a reed pen) = ペンでかきます',
      similarities: [
        'Instrument: で ≈ instrumental dative',
        'Location of action: で ≈ ἐν + dative',
        'Both express "by means of"',
      ],
      differences: [
        'Greek instrumental is morphological (dative case); Japanese uses で particle',
        'で covers both instrument and action-location; Greek uses different constructions',
        'Material/cause usage extends beyond typical Greek instrumental',
      ],
    },
    comparisons: [
      {
        particle: 'に',
        difference: 'に marks location of existence or destination; で marks location of activity. に = where something IS; で = where something HAPPENS',
        examples: [
          {
            id: 'de-ni-compare',
            chunks: [
              { jp: 'こうえん', romaji: 'kouen', gloss: 'park', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'IN', pos: 'particle' },
              { jp: 'います', romaji: 'imasu', gloss: 'am', pos: 'verb' },
            ],
            english: 'I am in the park (existence)',
            fullRomaji: 'kouen ni imasu.',
            register: 'polite',
            notes: 'Compare: こうえんであそびます = I play in the park (activity)',
          },
        ],
      },
    ],
    level: 'N5',
  },

  // も (mo) - Also/too marker
  {
    id: 'particle-mo',
    particle: 'も',
    romaji: 'mo',
    coreMeaning: 'Also/too marker - adds something to what was already mentioned',
    usages: [
      {
        description: 'Marks additional items ("X also/too")',
        examples: [
          {
            id: 'mo-ex-1',
            chunks: [
              { jp: 'わたし', romaji: 'watashi', gloss: 'I', pos: 'noun' },
              { jp: 'も', romaji: 'mo', gloss: 'ALSO', pos: 'particle' },
              { jp: 'がくせい', romaji: 'gakusei', gloss: 'student', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'am', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I am also a student.',
            fullRomaji: 'watashi mo gakusei desu.',
            register: 'polite',
          },
          {
            id: 'mo-ex-2',
            chunks: [
              { jp: 'コーヒー', romaji: 'koohii', gloss: 'coffee', pos: 'noun' },
              { jp: 'も', romaji: 'mo', gloss: 'ALSO', pos: 'particle' },
              { jp: 'おちゃ', romaji: 'ocha', gloss: 'tea', pos: 'noun' },
              { jp: 'も', romaji: 'mo', gloss: 'ALSO', pos: 'particle' },
              { jp: 'すき', romaji: 'suki', gloss: 'like', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I like both coffee and tea.',
            fullRomaji: 'koohii mo ocha mo suki desu.',
            register: 'polite',
            notes: 'も...も means "both...and" or "neither...nor" (in negative)',
          },
        ],
      },
      {
        description: 'Emphatic: even (with surprising amounts)',
        examples: [
          {
            id: 'mo-emphatic-1',
            chunks: [
              { jp: 'いちまんえん', romaji: 'ichiman en', gloss: '10,000 yen', pos: 'noun' },
              { jp: 'も', romaji: 'mo', gloss: 'EVEN', pos: 'particle' },
              { jp: 'かかりました', romaji: 'kakarimashita', gloss: 'cost', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'It cost as much as 10,000 yen!',
            fullRomaji: 'ichiman en mo kakarimashita.',
            register: 'polite',
            notes: 'も emphasizes the surprising amount',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'καί (kai) in additive sense',
      explanation: 'も functions like Greek καί when used to add items to a list or indicate "also." The emphatic "even" usage parallels Greek καί in intensifying contexts.',
      greekExample: 'καὶ ἐγὼ μαθητής εἰμι (I too am a student)',
      similarities: [
        'Both add items to what was already stated',
        'Both can express "even" for emphasis',
        'Both can be repeated (も...も / καί...καί) for "both...and"',
      ],
      differences: [
        'Greek καί is a conjunction; Japanese も is a particle replacing other particles',
        'も replaces は/が; Greek καί is added',
        'Japanese negation with も changes meaning (nothing/no one)',
      ],
    },
    level: 'N5',
  },

  // の (no) - Possessive/connector
  {
    id: 'particle-no',
    particle: 'の',
    romaji: 'no',
    coreMeaning: 'Connects nouns - possession, description, or apposition',
    usages: [
      {
        description: 'Marks possession (like English "\'s" or "of")',
        examples: [
          {
            id: 'no-poss-1',
            chunks: [
              { jp: 'わたし', romaji: 'watashi', gloss: 'I', pos: 'noun' },
              { jp: 'の', romaji: 'no', gloss: 'POSS', pos: 'particle' },
              { jp: 'ほん', romaji: 'hon', gloss: 'book', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'This is my book.',
            fullRomaji: 'watashi no hon desu.',
            register: 'polite',
          },
          {
            id: 'no-poss-2',
            chunks: [
              { jp: 'にほん', romaji: 'nihon', gloss: 'Japan', pos: 'noun' },
              { jp: 'の', romaji: 'no', gloss: 'OF', pos: 'particle' },
              { jp: 'たべもの', romaji: 'tabemono', gloss: 'food', pos: 'noun' },
            ],
            english: 'Japanese food (food of Japan)',
            fullRomaji: 'nihon no tabemono',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Connects descriptive nouns to other nouns',
        examples: [
          {
            id: 'no-desc-1',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'の', romaji: 'no', gloss: 'ATTR', pos: 'particle' },
              { jp: 'せんせい', romaji: 'sensei', gloss: 'teacher', pos: 'noun' },
            ],
            english: 'Japanese (language) teacher',
            fullRomaji: 'nihongo no sensei',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Nominalizer (turns preceding clause into noun)',
        examples: [
          {
            id: 'no-nom-1',
            chunks: [
              { jp: 'たべる', romaji: 'taberu', gloss: 'eat', pos: 'verb' },
              { jp: 'の', romaji: 'no', gloss: 'NOM', pos: 'particle' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'すき', romaji: 'suki', gloss: 'like', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I like eating.',
            fullRomaji: 'taberu no ga suki desu.',
            register: 'polite',
            notes: 'の turns the verb into a noun phrase',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Genitive case',
      explanation: 'の corresponds closely to the Greek genitive case for possession and description. Like the Greek genitive, の connects nouns showing various relationships (possessive, partitive, descriptive).',
      greekExample: 'τὸ βιβλίον τοῦ μαθητοῦ (the book of the student) = がくせいのほん',
      similarities: [
        'Both express possession',
        'Both can show descriptive relationships',
        'Both connect nouns in similar ways',
      ],
      differences: [
        'Greek genitive is morphological; の is a particle',
        'Japanese の can nominalize verbs; Greek uses different constructions',
        'の word order is opposite (possessor + の + possessed vs Greek possessed + genitive)',
      ],
    },
    level: 'N5',
  },

  // と (to) - And/With/Quotation
  {
    id: 'particle-to',
    particle: 'と',
    romaji: 'to',
    coreMeaning: 'Exhaustive "and", accompaniment "with", or quotation marker',
    usages: [
      {
        description: 'Connects nouns exhaustively ("A and B")',
        examples: [
          {
            id: 'to-and-1',
            chunks: [
              { jp: 'パン', romaji: 'pan', gloss: 'bread', pos: 'noun' },
              { jp: 'と', romaji: 'to', gloss: 'AND', pos: 'particle' },
              { jp: 'たまご', romaji: 'tamago', gloss: 'egg', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'たべました', romaji: 'tabemashita', gloss: 'ate', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I ate bread and eggs.',
            fullRomaji: 'pan to tamago wo tabemashita.',
            register: 'polite',
            notes: 'と lists items exhaustively (only these two)',
          },
        ],
      },
      {
        description: 'Marks accompaniment ("with someone")',
        examples: [
          {
            id: 'to-with-1',
            chunks: [
              { jp: 'ともだち', romaji: 'tomodachi', gloss: 'friend', pos: 'noun' },
              { jp: 'と', romaji: 'to', gloss: 'WITH', pos: 'particle' },
              { jp: 'えいが', romaji: 'eiga', gloss: 'movie', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'みました', romaji: 'mimashita', gloss: 'watched', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I watched a movie with a friend.',
            fullRomaji: 'tomodachi to eiga wo mimashita.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Quotation marker (after quoted speech)',
        examples: [
          {
            id: 'to-quote-1',
            chunks: [
              { jp: '「おはよう」', romaji: '"ohayou"', gloss: '"good morning"', pos: 'other' },
              { jp: 'と', romaji: 'to', gloss: 'QUOT', pos: 'particle' },
              { jp: 'いいました', romaji: 'iimashita', gloss: 'said', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'They said "good morning."',
            fullRomaji: '"ohayou" to iimashita.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'καί (listing) / μετά + genitive / ὅτι/quotation',
      explanation: 'と covers multiple Greek constructions: καί for "and" (listing), μετά + genitive for accompaniment, and ὅτι for introducing quotations or reported speech.',
      greekExample: 'ἦλθον μετὰ τοῦ φίλου (I came with my friend) = ともだちときました',
      similarities: [
        'Listing: と ≈ καί',
        'Accompaniment: と ≈ μετά + genitive',
        'Quotation: と ≈ ὅτι',
      ],
      differences: [
        'Japanese uses one particle for these three functions',
        'Greek uses different constructions for each',
        'と is exhaustive; Greek καί can be either',
      ],
    },
    level: 'N5',
  },

  // や (ya) - Non-exhaustive "and"
  {
    id: 'particle-ya',
    particle: 'や',
    romaji: 'ya',
    coreMeaning: 'Non-exhaustive "and" - lists examples, not complete items',
    usages: [
      {
        description: 'Lists examples (implying there are more)',
        examples: [
          {
            id: 'ya-ex-1',
            chunks: [
              { jp: 'りんご', romaji: 'ringo', gloss: 'apple', pos: 'noun' },
              { jp: 'や', romaji: 'ya', gloss: 'AND', pos: 'particle' },
              { jp: 'バナナ', romaji: 'banana', gloss: 'banana', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'かいました', romaji: 'kaimashita', gloss: 'bought', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I bought apples, bananas, etc.',
            fullRomaji: 'ringo ya banana wo kaimashita.',
            register: 'polite',
            notes: 'や implies there were other fruits too',
          },
          {
            id: 'ya-ex-2',
            chunks: [
              { jp: 'にほん', romaji: 'nihon', gloss: 'Japan', pos: 'noun' },
              { jp: 'や', romaji: 'ya', gloss: 'AND', pos: 'particle' },
              { jp: 'ちゅうごく', romaji: 'chuugoku', gloss: 'China', pos: 'noun' },
              { jp: 'や', romaji: 'ya', gloss: 'AND', pos: 'particle' },
              { jp: 'かんこく', romaji: 'kankoku', gloss: 'Korea', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
              { jp: 'いきたい', romaji: 'ikitai', gloss: 'want to go', pos: 'verb' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I want to go to Japan, China, Korea, and other places.',
            fullRomaji: 'nihon ya chuugoku ya kankoku ni ikitai desu.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'τε...τε / Open-ended listing',
      explanation: 'や is like Greek τε...τε when used to give examples without claiming completeness. It differs from と which is exhaustive.',
      greekExample: 'Similar to listing with ἄλλα implied',
      similarities: [
        'Both suggest the list is not complete',
        'Both are used for giving examples',
      ],
      differences: [
        'Greek has no exact equivalent particle',
        'Japanese clearly distinguishes exhaustive (と) from non-exhaustive (や)',
      ],
    },
    comparisons: [
      {
        particle: 'と',
        difference: 'と lists ALL items (exhaustive); や lists EXAMPLES (implying more exist). "A and B" vs "things like A and B"',
        examples: [
          {
            id: 'ya-to-compare',
            chunks: [
              { jp: 'パン', romaji: 'pan', gloss: 'bread', pos: 'noun' },
              { jp: 'と', romaji: 'to', gloss: 'AND', pos: 'particle' },
              { jp: 'たまご', romaji: 'tamago', gloss: 'egg', pos: 'noun' },
            ],
            english: 'bread AND eggs (only these two)',
            fullRomaji: 'pan to tamago',
            register: 'polite',
            notes: 'Compare: パンやたまご = bread, eggs, etc. (and maybe more)',
          },
        ],
      },
    ],
    level: 'N5',
  },

  // か (ka) - Question / Or
  {
    id: 'particle-ka',
    particle: 'か',
    romaji: 'ka',
    coreMeaning: 'Question marker or "or" between options',
    usages: [
      {
        description: 'Makes a sentence into a question (sentence-final)',
        examples: [
          {
            id: 'ka-q-1',
            chunks: [
              { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
              { jp: 'なん', romaji: 'nan', gloss: 'what', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'What is this?',
            fullRomaji: 'kore wa nan desu ka.',
            register: 'polite',
          },
          {
            id: 'ka-q-2',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'が', romaji: 'ga', gloss: 'SUBJ', pos: 'particle' },
              { jp: 'わかります', romaji: 'wakarimasu', gloss: 'understand', pos: 'verb' },
              { jp: 'か', romaji: 'ka', gloss: 'Q', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Do you understand Japanese?',
            fullRomaji: 'nihongo ga wakarimasu ka.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Means "or" between nouns/options',
        examples: [
          {
            id: 'ka-or-1',
            chunks: [
              { jp: 'コーヒー', romaji: 'koohii', gloss: 'coffee', pos: 'noun' },
              { jp: 'か', romaji: 'ka', gloss: 'OR', pos: 'particle' },
              { jp: 'おちゃ', romaji: 'ocha', gloss: 'tea', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'のみます', romaji: 'nomimasu', gloss: 'drink', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I will drink coffee or tea.',
            fullRomaji: 'koohii ka ocha wo nomimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'With question words: makes them indefinite (something, someone)',
        examples: [
          {
            id: 'ka-indef-1',
            chunks: [
              { jp: 'なに', romaji: 'nani', gloss: 'what', pos: 'noun' },
              { jp: 'か', romaji: 'ka', gloss: 'SOME', pos: 'particle' },
              { jp: 'たべたい', romaji: 'tabetai', gloss: 'want to eat', pos: 'verb' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I want to eat something.',
            fullRomaji: 'nanika tabetai desu.',
            register: 'polite',
            notes: 'なに + か = something',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Question particle / ἤ (or)',
      explanation: 'か as a question marker is like the Greek question particle (though Greek often uses intonation alone). The "or" usage corresponds to Greek ἤ.',
      greekExample: 'ἤ for "or": ἄρτον ἢ κρέας (bread or meat) = パンかにく',
      similarities: [
        'Both mark questions',
        'Both express "or" between alternatives',
        'Both can create indefinites with question words',
      ],
      differences: [
        'Japanese か is sentence-final; Greek often relies on word order',
        'Japanese always requires か for polite questions',
      ],
    },
    level: 'N5',
  },

  // ね (ne) - Confirmation seeking
  {
    id: 'particle-ne',
    particle: 'ね',
    romaji: 'ne',
    coreMeaning: 'Seeks agreement or confirmation - "isn\'t it?", "right?"',
    usages: [
      {
        description: 'Seeks agreement from listener',
        examples: [
          {
            id: 'ne-ex-1',
            chunks: [
              { jp: 'いい', romaji: 'ii', gloss: 'good', pos: 'adj' },
              { jp: 'てんき', romaji: 'tenki', gloss: 'weather', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'ね', romaji: 'ne', gloss: 'right?', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Nice weather, isn\'t it?',
            fullRomaji: 'ii tenki desu ne.',
            register: 'polite',
          },
          {
            id: 'ne-ex-2',
            chunks: [
              { jp: 'おいしい', romaji: 'oishii', gloss: 'delicious', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'ね', romaji: 'ne', gloss: 'right?', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'It\'s delicious, isn\'t it?',
            fullRomaji: 'oishii desu ne.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Softens statements or shows shared understanding',
        examples: [
          {
            id: 'ne-soft-1',
            chunks: [
              { jp: 'そう', romaji: 'sou', gloss: 'so', pos: 'adverb' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'ね', romaji: 'ne', gloss: 'indeed', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'That\'s right, isn\'t it. / Indeed.',
            fullRomaji: 'sou desu ne.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'οὐ / μή + question (expects "yes")',
      explanation: 'ね is like Greek questions expecting agreement (using οὐ for positive expectation). It signals the speaker expects the listener to share their view.',
      greekExample: 'οὐ καλόν ἐστιν; (Isn\'t it beautiful?) - expects "yes"',
      similarities: [
        'Both seek confirmation or agreement',
        'Both create conversational engagement',
      ],
      differences: [
        'Japanese ね is a simple particle; Greek uses negation patterns',
        'ね is much more frequent in daily conversation',
        'ね can soften statements; Greek uses different constructions',
      ],
    },
    level: 'N5',
  },

  // よ (yo) - Assertion/Emphasis
  {
    id: 'particle-yo',
    particle: 'よ',
    romaji: 'yo',
    coreMeaning: 'Emphasizes information, often new to the listener',
    usages: [
      {
        description: 'Emphasizes new information or assertion',
        examples: [
          {
            id: 'yo-ex-1',
            chunks: [
              { jp: 'これ', romaji: 'kore', gloss: 'this', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
              { jp: 'おいしい', romaji: 'oishii', gloss: 'delicious', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'よ', romaji: 'yo', gloss: '!', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'This is delicious! (You should know!)',
            fullRomaji: 'kore wa oishii desu yo.',
            register: 'polite',
          },
          {
            id: 'yo-ex-2',
            chunks: [
              { jp: 'もう', romaji: 'mou', gloss: 'already', pos: 'adverb' },
              { jp: 'いちじ', romaji: 'ichiji', gloss: '1 o\'clock', pos: 'noun' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: 'よ', romaji: 'yo', gloss: '!', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'It\'s already 1 o\'clock! (Did you know?)',
            fullRomaji: 'mou ichiji desu yo.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Gives advice or warning',
        examples: [
          {
            id: 'yo-warn-1',
            chunks: [
              { jp: 'きをつけて', romaji: 'ki wo tsukete', gloss: 'be careful', pos: 'verb' },
              { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
              { jp: 'よ', romaji: 'yo', gloss: '!', pos: 'particle' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Be careful! (I\'m telling you!)',
            fullRomaji: 'ki wo tsukete kudasai yo.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Emphatic particles (δή, γε, μέν)',
      explanation: 'よ is similar to Greek emphatic particles that add force to assertions. It\'s used when the speaker wants to convey something they believe the listener doesn\'t know.',
      greekExample: 'Greek δή adds emphasis: οὗτός ἐστιν δή (This IS the one!)',
      similarities: [
        'Both add emphasis or assertion',
        'Both convey speaker certainty',
      ],
      differences: [
        'よ is always sentence-final; Greek particles can move',
        'よ specifically signals new information for listener',
      ],
    },
    level: 'N5',
  },

  // へ (e) - Direction
  {
    id: 'particle-he',
    particle: 'へ',
    romaji: 'e',
    coreMeaning: 'Direction marker - toward (read as "e")',
    usages: [
      {
        description: 'Indicates direction of movement',
        examples: [
          {
            id: 'he-ex-1',
            chunks: [
              { jp: 'にほん', romaji: 'nihon', gloss: 'Japan', pos: 'noun' },
              { jp: 'へ', romaji: 'e', gloss: 'TO', pos: 'particle' },
              { jp: 'いきます', romaji: 'ikimasu', gloss: 'go', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I\'m going toward Japan.',
            fullRomaji: 'nihon e ikimasu.',
            register: 'polite',
            notes: 'へ is written "he" but pronounced "e"',
          },
          {
            id: 'he-ex-2',
            chunks: [
              { jp: 'みなみ', romaji: 'minami', gloss: 'south', pos: 'noun' },
              { jp: 'へ', romaji: 'e', gloss: 'TOWARD', pos: 'particle' },
              { jp: 'むかいます', romaji: 'mukaimasu', gloss: 'head toward', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I\'m heading south.',
            fullRomaji: 'minami e mukaimasu.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'πρός + accusative / εἰς + accusative',
      explanation: 'へ corresponds to Greek directional prepositions like πρός (toward) or εἰς (into). It emphasizes direction more than arrival at destination.',
      greekExample: 'πρὸς τὴν πόλιν (toward the city) = まちへ',
      similarities: [
        'Both indicate direction of movement',
        'Both emphasize the path rather than destination',
      ],
      differences: [
        'Greek uses prepositions; Japanese uses a particle',
        'に can also mark direction with arrival focus; Greek distinguishes less',
      ],
    },
    comparisons: [
      {
        particle: 'に',
        difference: 'へ emphasizes direction/heading; に emphasizes destination/arrival. へ = "toward X"; に = "to X (arriving)"',
        examples: [
          {
            id: 'he-ni-compare',
            chunks: [
              { jp: 'がっこう', romaji: 'gakkou', gloss: 'school', pos: 'noun' },
              { jp: 'に', romaji: 'ni', gloss: 'TO', pos: 'particle' },
              { jp: 'いきます', romaji: 'ikimasu', gloss: 'go', pos: 'verb' },
            ],
            english: 'I go to school (arriving there)',
            fullRomaji: 'gakkou ni ikimasu',
            register: 'polite',
            notes: 'Compare: がっこうへいきます = heading toward school',
          },
        ],
      },
    ],
    level: 'N5',
  },

  // から (kara) - From / Because
  {
    id: 'particle-kara',
    particle: 'から',
    romaji: 'kara',
    coreMeaning: 'Starting point (from) or reason (because)',
    usages: [
      {
        description: 'Marks starting point in space or time',
        examples: [
          {
            id: 'kara-from-1',
            chunks: [
              { jp: 'とうきょう', romaji: 'toukyou', gloss: 'Tokyo', pos: 'noun' },
              { jp: 'から', romaji: 'kara', gloss: 'FROM', pos: 'particle' },
              { jp: 'きました', romaji: 'kimashita', gloss: 'came', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I came from Tokyo.',
            fullRomaji: 'toukyou kara kimashita.',
            register: 'polite',
          },
          {
            id: 'kara-from-2',
            chunks: [
              { jp: 'くじ', romaji: 'kuji', gloss: '9 o\'clock', pos: 'noun' },
              { jp: 'から', romaji: 'kara', gloss: 'FROM', pos: 'particle' },
              { jp: 'ごじ', romaji: 'goji', gloss: '5 o\'clock', pos: 'noun' },
              { jp: 'まで', romaji: 'made', gloss: 'UNTIL', pos: 'particle' },
              { jp: 'はたらきます', romaji: 'hatarakimasu', gloss: 'work', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I work from 9 to 5.',
            fullRomaji: 'kuji kara goji made hatarakimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Indicates reason or cause ("because")',
        examples: [
          {
            id: 'kara-because-1',
            chunks: [
              { jp: 'あつい', romaji: 'atsui', gloss: 'hot', pos: 'adj' },
              { jp: 'から', romaji: 'kara', gloss: 'BECAUSE', pos: 'particle' },
              { jp: 'まど', romaji: 'mado', gloss: 'window', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'あけて', romaji: 'akete', gloss: 'open', pos: 'verb' },
              { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Please open the window because it\'s hot.',
            fullRomaji: 'atsui kara mado wo akete kudasai.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks material source',
        examples: [
          {
            id: 'kara-material-1',
            chunks: [
              { jp: 'おこめ', romaji: 'okome', gloss: 'rice', pos: 'noun' },
              { jp: 'から', romaji: 'kara', gloss: 'FROM', pos: 'particle' },
              { jp: 'おさけ', romaji: 'osake', gloss: 'sake', pos: 'noun' },
              { jp: 'を', romaji: 'wo', gloss: 'OBJ', pos: 'particle' },
              { jp: 'つくります', romaji: 'tsukurimasu', gloss: 'make', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Sake is made from rice.',
            fullRomaji: 'okome kara osake wo tsukurimasu.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'ἀπό + genitive / διά + accusative',
      explanation: 'から for "from" corresponds to Greek ἀπό + genitive. For "because," it parallels διά + accusative (causal) or ὅτι clauses.',
      greekExample: 'ἀπὸ τῆς πόλεως (from the city) = まちから',
      similarities: [
        'Starting point: から ≈ ἀπό + genitive',
        'Cause: から ≈ διά + accusative / ὅτι',
      ],
      differences: [
        'Japanese uses one particle for space, time, and cause',
        'Greek uses different constructions for each',
      ],
    },
    level: 'N5',
  },

  // まで (made) - Until/To
  {
    id: 'particle-made',
    particle: 'まで',
    romaji: 'made',
    coreMeaning: 'End point - until, up to, as far as',
    usages: [
      {
        description: 'Marks end point in space',
        examples: [
          {
            id: 'made-space-1',
            chunks: [
              { jp: 'えき', romaji: 'eki', gloss: 'station', pos: 'noun' },
              { jp: 'まで', romaji: 'made', gloss: 'TO', pos: 'particle' },
              { jp: 'あるきます', romaji: 'arukimasu', gloss: 'walk', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I walk to the station. (as far as)',
            fullRomaji: 'eki made arukimasu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Marks end point in time',
        examples: [
          {
            id: 'made-time-1',
            chunks: [
              { jp: 'あした', romaji: 'ashita', gloss: 'tomorrow', pos: 'noun' },
              { jp: 'まで', romaji: 'made', gloss: 'UNTIL', pos: 'particle' },
              { jp: 'まって', romaji: 'matte', gloss: 'waiting', pos: 'verb' },
              { jp: 'ください', romaji: 'kudasai', gloss: 'please', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Please wait until tomorrow.',
            fullRomaji: 'ashita made matte kudasai.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'Emphasizes extent ("even")',
        examples: [
          {
            id: 'made-extent-1',
            chunks: [
              { jp: 'せんせい', romaji: 'sensei', gloss: 'teacher', pos: 'noun' },
              { jp: 'まで', romaji: 'made', gloss: 'EVEN', pos: 'particle' },
              { jp: 'わらいました', romaji: 'waraimashita', gloss: 'laughed', pos: 'verb' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Even the teacher laughed.',
            fullRomaji: 'sensei made waraimashita.',
            register: 'polite',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'ἕως + genitive / μέχρι',
      explanation: 'まで corresponds to Greek ἕως or μέχρι meaning "until" or "as far as." Both mark the extent or limit of an action.',
      greekExample: 'μέχρι τῆς θαλάσσης (as far as the sea) = うみまで',
      similarities: [
        'Both mark spatial and temporal limits',
        'Both can express "as far as" or "until"',
      ],
      differences: [
        'Japanese まで can mean "even"; Greek uses καί for this',
        'から...まで is a common pair; Greek may use ἀπό...ἕως',
      ],
    },
    level: 'N5',
  },

  // より (yori) - Comparison
  {
    id: 'particle-yori',
    particle: 'より',
    romaji: 'yori',
    coreMeaning: 'Comparison marker - "than"',
    usages: [
      {
        description: 'Marks the standard of comparison',
        examples: [
          {
            id: 'yori-ex-1',
            chunks: [
              { jp: 'にほんご', romaji: 'nihongo', gloss: 'Japanese', pos: 'noun' },
              { jp: 'は', romaji: 'wa', gloss: 'TOPIC', pos: 'particle' },
              { jp: 'えいご', romaji: 'eigo', gloss: 'English', pos: 'noun' },
              { jp: 'より', romaji: 'yori', gloss: 'THAN', pos: 'particle' },
              { jp: 'むずかしい', romaji: 'muzukashii', gloss: 'difficult', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'Japanese is more difficult than English.',
            fullRomaji: 'nihongo wa eigo yori muzukashii desu.',
            register: 'polite',
          },
          {
            id: 'yori-ex-2',
            chunks: [
              { jp: 'きのう', romaji: 'kinou', gloss: 'yesterday', pos: 'noun' },
              { jp: 'より', romaji: 'yori', gloss: 'THAN', pos: 'particle' },
              { jp: 'あたたかい', romaji: 'atatakai', gloss: 'warm', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'It\'s warmer than yesterday.',
            fullRomaji: 'kinou yori atatakai desu.',
            register: 'polite',
          },
        ],
      },
      {
        description: 'With ～のほうが for emphasis',
        examples: [
          {
            id: 'yori-hou-1',
            chunks: [
              { jp: 'コーヒー', romaji: 'koohii', gloss: 'coffee', pos: 'noun' },
              { jp: 'より', romaji: 'yori', gloss: 'THAN', pos: 'particle' },
              { jp: 'おちゃ', romaji: 'ocha', gloss: 'tea', pos: 'noun' },
              { jp: 'のほうが', romaji: 'no hou ga', gloss: 'MORE', pos: 'other' },
              { jp: 'すき', romaji: 'suki', gloss: 'like', pos: 'adj' },
              { jp: 'です', romaji: 'desu', gloss: 'is', pos: 'aux' },
              { jp: '。', romaji: '.', pos: 'punct' },
            ],
            english: 'I like tea more than coffee.',
            fullRomaji: 'koohii yori ocha no hou ga suki desu.',
            register: 'polite',
            notes: 'のほうが emphasizes the preferred choice',
          },
        ],
      },
    ],
    greekLens: {
      greekConcept: 'Genitive of comparison / ἤ (than)',
      explanation: 'より parallels the Greek genitive of comparison or the conjunction ἤ (than). Both establish what is being compared against.',
      greekExample: 'σοφώτερος ἐμοῦ (wiser than me) = わたしよりかしこい',
      similarities: [
        'Both mark the standard of comparison',
        'Both work with comparative adjectives',
      ],
      differences: [
        'Japanese uses より particle; Greek uses genitive case or ἤ',
        'Japanese word order differs (standard + より + adjective)',
      ],
    },
    level: 'N5',
  },
];

// Export all particles
export const allParticles = coreParticles;

// Helper to get particle by character
export function getParticleByChar(char: string): Particle | undefined {
  return allParticles.find((p) => p.particle === char);
}
