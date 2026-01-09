/**
 * Core content types for the Japanese learning app
 * All Japanese text is stored as chunks with romaji for per-token transliteration
 */

// JLPT levels
export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

// Content categories
export type ContentCategory =
  | 'kana'
  | 'vocabulary'
  | 'grammar'
  | 'particles'
  | 'verbs'
  | 'adjectives'
  | 'phrases'
  | 'kanji'
  | 'reading'
  | 'listening';

// A single chunk of Japanese text with all necessary readings
export interface JapaneseChunk {
  /** Japanese text (hiragana, katakana, or kanji) */
  jp: string;
  /** Romaji transliteration (required) */
  romaji: string;
  /** Furigana reading for kanji (required if jp contains kanji) */
  furigana?: string;
  /** English gloss for this specific chunk (optional) */
  gloss?: string;
  /** Part of speech or grammatical role */
  pos?: 'noun' | 'verb' | 'adj' | 'particle' | 'adverb' | 'conj' | 'aux' | 'punct' | 'cop' | 'other';
}

// A complete Japanese sentence or phrase with chunked transliteration
export interface JapaneseSentence {
  /** Unique ID */
  id: string;
  /** Chunked Japanese text with per-token romaji */
  chunks: JapaneseChunk[];
  /** Full English translation */
  english: string;
  /** Full romaji (for convenience/backup) */
  fullRomaji: string;
  /** Audio file path (if pre-recorded) */
  audioPath?: string;
  /** Notes or context */
  notes?: string;
  /** Register/politeness level */
  register?: 'polite' | 'plain' | 'formal' | 'casual';
}

// Vocabulary item
export interface VocabularyItem {
  id: string;
  /** The word in Japanese */
  word: JapaneseChunk;
  /** Full reading if different from word.jp */
  reading?: string;
  /** English meaning(s) */
  meanings: string[];
  /** Part of speech */
  partOfSpeech: string;
  /** JLPT level */
  level: JLPTLevel;
  /**
   * Pitch accent pattern. Common formats:
   * - "LH" (low-high), "HLL" (high-low-low), etc. using L/H notation
   * - Numbers indicating the mora where pitch drops (0 = flat, 1 = drops after first mora)
   * - e.g., "LHH" for たべる (low-high-high), "HLL" for ありがとう
   */
  pitchAccent?: string;
  /** Example sentences */
  examples: JapaneseSentence[];
  /** Related words */
  related?: string[];
  /** Tags for categorization */
  tags: string[];
  /**
   * Cultural note explaining usage context, formality, or cultural nuances.
   * Helps learners understand when and how to use the word naturally.
   */
  culturalNote?: string;
}

// Grammar point
export interface GrammarPoint {
  id: string;
  /** Short title (e.g., "て-form") */
  title: string;
  /** Pattern in Japanese chunks */
  pattern: JapaneseChunk[];
  /** Pattern in romaji */
  patternRomaji: string;
  /** Detailed explanation */
  explanation: string;
  /** Formation rules */
  formation: string[];
  /** JLPT level */
  level: JLPTLevel;
  /** Example sentences demonstrating the pattern */
  examples: JapaneseSentence[];
  /** Common mistakes to avoid */
  commonMistakes?: string[];
  /** Related grammar points */
  related?: string[];
  /** Koine Greek lens mapping (optional but recommended) */
  greekLens?: GreekLensMapping;
  /** Tags for categorization */
  tags: string[];
}

// Koine Greek lens mapping for grammar
export interface GreekLensMapping {
  /** Greek grammatical concept that maps to this Japanese construct */
  greekConcept: string;
  /** Detailed explanation of the mapping */
  explanation: string;
  /** Greek example (optional) */
  greekExample?: string;
  /** Key differences to note */
  differences?: string[];
  /** Similarities that aid understanding */
  similarities?: string[];
}

// Particle with Greek lens
export interface Particle {
  id: string;
  /** The particle */
  particle: string;
  /** Romaji */
  romaji: string;
  /** Core meaning/function */
  coreMeaning: string;
  /** Detailed usage explanations */
  usages: {
    description: string;
    examples: JapaneseSentence[];
  }[];
  /** Greek case/preposition mapping */
  greekLens: GreekLensMapping;
  /** Comparison with similar particles */
  comparisons?: {
    particle: string;
    difference: string;
    examples: JapaneseSentence[];
  }[];
  /** JLPT level */
  level: JLPTLevel;
}

// Kana character
export interface KanaCharacter {
  id: string;
  /** Hiragana form */
  hiragana: string;
  /** Katakana form */
  katakana: string;
  /** Romaji */
  romaji: string;
  /** Row name (a, ka, sa, etc.) */
  row: string;
  /** Column (a, i, u, e, o) */
  column: string;
  /** Type: basic, dakuten, handakuten, combo */
  type: 'basic' | 'dakuten' | 'handakuten' | 'combo' | 'special';
  /** Mnemonic for learning */
  mnemonic?: string;
  /** Similar-looking characters to watch out for */
  lookAlikes?: string[];
}

// Kanji character
export interface KanjiCharacter {
  id: string;
  /** The kanji */
  kanji: string;
  /** Meanings */
  meanings: string[];
  /** On'yomi readings (Chinese) */
  onyomi: string[];
  /** Kun'yomi readings (Japanese) */
  kunyomi: string[];
  /** Stroke count */
  strokeCount: number;
  /** JLPT level */
  level: JLPTLevel;
  /** Radicals */
  radicals?: string[];
  /** Mnemonic */
  mnemonic?: string;
  /** Example vocabulary using this kanji */
  vocabulary: VocabularyItem[];
}

// Lesson structure
export interface Lesson {
  id: string;
  /** Lesson title */
  title: string;
  /** Short description */
  description: string;
  /** JLPT level */
  level: JLPTLevel;
  /** Category */
  category: ContentCategory;
  /** Module this lesson belongs to */
  moduleId: string;
  /** Order within module */
  order: number;
  /** Prerequisites (lesson IDs) */
  prerequisites: string[];
  /** Estimated time in minutes */
  estimatedMinutes: number;
  /** Lesson content sections */
  sections: LessonSection[];
  /** Vocabulary introduced in this lesson */
  vocabulary: VocabularyItem[];
  /** Grammar points covered */
  grammarPoints: GrammarPoint[];
  /** Practice questions */
  practice: PracticeQuestion[];
  /** Tags */
  tags: string[];
}

// Lesson section (explanation, examples, etc.)
export interface LessonSection {
  id: string;
  /** Section type */
  type: 'explanation' | 'examples' | 'practice' | 'summary' | 'greek-lens' | 'cultural-note';
  /** Section title */
  title: string;
  /** Markdown content */
  content: string;
  /** Example sentences (if type is 'examples') */
  examples?: JapaneseSentence[];
  /** Greek lens content (if type is 'greek-lens') */
  greekLens?: GreekLensMapping;
}

// Practice question types
export type PracticeType =
  | 'jp-to-en'        // Translate Japanese to English
  | 'en-to-jp'        // Translate English to Japanese (with hints)
  | 'particle-fill'   // Fill in the correct particle
  | 'conjugation'     // Conjugate the verb/adjective
  | 'kana-reading'    // Read and type the kana
  | 'listening'       // Listen and respond
  | 'multiple-choice' // Multiple choice
  | 'typing'          // Free typing answer
  | 'reorder';        // Reorder chunks to form sentence

// Practice question
export interface PracticeQuestion {
  id: string;
  /** Question type */
  type: PracticeType;
  /** The prompt/question */
  prompt: JapaneseSentence | string;
  /** Correct answer(s) */
  correctAnswers: string[];
  /** Acceptable alternatives */
  acceptableAnswers?: string[];
  /** Wrong answer options (for multiple choice) */
  wrongOptions?: string[];
  /** Hints available */
  hints?: string[];
  /** Explanation shown after answer */
  explanation?: string;
  /** Difficulty (1-5) */
  difficulty: number;
  /** Related content IDs */
  relatedContent?: string[];
  /** Category for analytics */
  category: ContentCategory;
}

// Module (collection of lessons)
export interface Module {
  id: string;
  /** Module title */
  title: string;
  /** Description */
  description: string;
  /** JLPT level */
  level: JLPTLevel;
  /** Module order within level */
  order: number;
  /** Lesson IDs in order */
  lessonIds: string[];
  /** Estimated total time */
  estimatedMinutes: number;
  /** Icon name */
  icon: string;
  /** Color theme */
  color: string;
}

// Level curriculum
export interface LevelCurriculum {
  level: JLPTLevel;
  title: string;
  description: string;
  modules: Module[];
  /** Total vocabulary count */
  vocabularyCount: number;
  /** Total kanji count */
  kanjiCount: number;
  /** Total grammar points */
  grammarCount: number;
}
