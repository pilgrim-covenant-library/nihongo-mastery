'use client';

/**
 * Typing Practice Page - Practice typing Japanese words and sentences
 *
 * Features:
 * - Romaji to hiragana/katakana conversion with wanakana
 * - Multiple modes: hear word → type, see kanji → type reading
 * - Real-time validation
 * - Progress tracking
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import * as wanakana from 'wanakana';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { useTTS } from '@/lib/tts';
import { cn } from '@/lib/utils';
import {
  Keyboard,
  Volume2,
  Check,
  X,
  ChevronRight,
  RefreshCcw,
  ArrowLeft,
  Eye,
  EyeOff,
} from 'lucide-react';
import Link from 'next/link';

// Exercise type
interface TypingExercise {
  id: string;
  japanese: string;
  romaji: string;
  english: string;
  category: 'hiragana' | 'katakana' | 'vocabulary' | 'verbs' | 'phrases';
  difficulty: number;
}

// Hiragana exercises - all basic characters
const hiraganaExercises: TypingExercise[] = [
  { id: 'h1', japanese: 'あいうえお', romaji: 'aiueo', english: 'A-I-U-E-O (vowels)', category: 'hiragana', difficulty: 1 },
  { id: 'h2', japanese: 'かきくけこ', romaji: 'kakikukeko', english: 'KA-KI-KU-KE-KO', category: 'hiragana', difficulty: 1 },
  { id: 'h3', japanese: 'さしすせそ', romaji: 'sashisuseso', english: 'SA-SHI-SU-SE-SO', category: 'hiragana', difficulty: 1 },
  { id: 'h4', japanese: 'たちつてと', romaji: 'tachitsuteto', english: 'TA-CHI-TSU-TE-TO', category: 'hiragana', difficulty: 1 },
  { id: 'h5', japanese: 'なにぬねの', romaji: 'naninuneno', english: 'NA-NI-NU-NE-NO', category: 'hiragana', difficulty: 1 },
  { id: 'h6', japanese: 'はひふへほ', romaji: 'hahifuheho', english: 'HA-HI-FU-HE-HO', category: 'hiragana', difficulty: 1 },
  { id: 'h7', japanese: 'まみむめも', romaji: 'mamimumemo', english: 'MA-MI-MU-ME-MO', category: 'hiragana', difficulty: 1 },
  { id: 'h8', japanese: 'やゆよ', romaji: 'yayuyo', english: 'YA-YU-YO', category: 'hiragana', difficulty: 1 },
  { id: 'h9', japanese: 'らりるれろ', romaji: 'rarirurero', english: 'RA-RI-RU-RE-RO', category: 'hiragana', difficulty: 1 },
  { id: 'h10', japanese: 'わをん', romaji: 'wawon', english: 'WA-WO-N', category: 'hiragana', difficulty: 1 },
  { id: 'h11', japanese: 'がぎぐげご', romaji: 'gagigugego', english: 'GA-GI-GU-GE-GO (dakuten)', category: 'hiragana', difficulty: 2 },
  { id: 'h12', japanese: 'ざじずぜぞ', romaji: 'zajizuzezo', english: 'ZA-JI-ZU-ZE-ZO (dakuten)', category: 'hiragana', difficulty: 2 },
  { id: 'h13', japanese: 'だぢづでど', romaji: 'dadizudedo', english: 'DA-DI-DZU-DE-DO (dakuten)', category: 'hiragana', difficulty: 2 },
  { id: 'h14', japanese: 'ばびぶべぼ', romaji: 'babibubebo', english: 'BA-BI-BU-BE-BO (dakuten)', category: 'hiragana', difficulty: 2 },
  { id: 'h15', japanese: 'ぱぴぷぺぽ', romaji: 'papipupepo', english: 'PA-PI-PU-PE-PO (handakuten)', category: 'hiragana', difficulty: 2 },
];

// Katakana exercises
const katakanaExercises: TypingExercise[] = [
  { id: 'k1', japanese: 'アイウエオ', romaji: 'aiueo', english: 'A-I-U-E-O (vowels)', category: 'katakana', difficulty: 1 },
  { id: 'k2', japanese: 'カキクケコ', romaji: 'kakikukeko', english: 'KA-KI-KU-KE-KO', category: 'katakana', difficulty: 1 },
  { id: 'k3', japanese: 'サシスセソ', romaji: 'sashisuseso', english: 'SA-SHI-SU-SE-SO', category: 'katakana', difficulty: 1 },
  { id: 'k4', japanese: 'タチツテト', romaji: 'tachitsuteto', english: 'TA-CHI-TSU-TE-TO', category: 'katakana', difficulty: 1 },
  { id: 'k5', japanese: 'ナニヌネノ', romaji: 'naninuneno', english: 'NA-NI-NU-NE-NO', category: 'katakana', difficulty: 1 },
  { id: 'k6', japanese: 'ハヒフヘホ', romaji: 'hahifuheho', english: 'HA-HI-FU-HE-HO', category: 'katakana', difficulty: 1 },
  { id: 'k7', japanese: 'マミムメモ', romaji: 'mamimumemo', english: 'MA-MI-MU-ME-MO', category: 'katakana', difficulty: 1 },
  { id: 'k8', japanese: 'ヤユヨ', romaji: 'yayuyo', english: 'YA-YU-YO', category: 'katakana', difficulty: 1 },
  { id: 'k9', japanese: 'ラリルレロ', romaji: 'rarirurero', english: 'RA-RI-RU-RE-RO', category: 'katakana', difficulty: 1 },
  { id: 'k10', japanese: 'ワヲン', romaji: 'wawon', english: 'WA-WO-N', category: 'katakana', difficulty: 1 },
  // Foreign words in katakana
  { id: 'k11', japanese: 'コーヒー', romaji: 'ko-hi-', english: 'coffee', category: 'katakana', difficulty: 2 },
  { id: 'k12', japanese: 'テレビ', romaji: 'terebi', english: 'TV', category: 'katakana', difficulty: 2 },
  { id: 'k13', japanese: 'パソコン', romaji: 'pasokon', english: 'computer', category: 'katakana', difficulty: 2 },
  { id: 'k14', japanese: 'アメリカ', romaji: 'amerika', english: 'America', category: 'katakana', difficulty: 2 },
  { id: 'k15', japanese: 'レストラン', romaji: 'resutoran', english: 'restaurant', category: 'katakana', difficulty: 2 },
];

// Vocabulary exercises
const vocabularyExercises: TypingExercise[] = [
  { id: 'v1', japanese: 'ねこ', romaji: 'neko', english: 'cat', category: 'vocabulary', difficulty: 1 },
  { id: 'v2', japanese: 'いぬ', romaji: 'inu', english: 'dog', category: 'vocabulary', difficulty: 1 },
  { id: 'v3', japanese: 'ほん', romaji: 'hon', english: 'book', category: 'vocabulary', difficulty: 1 },
  { id: 'v4', japanese: 'みず', romaji: 'mizu', english: 'water', category: 'vocabulary', difficulty: 1 },
  { id: 'v5', japanese: 'やま', romaji: 'yama', english: 'mountain', category: 'vocabulary', difficulty: 1 },
  { id: 'v6', japanese: 'かわ', romaji: 'kawa', english: 'river', category: 'vocabulary', difficulty: 1 },
  { id: 'v7', japanese: 'はな', romaji: 'hana', english: 'flower', category: 'vocabulary', difficulty: 1 },
  { id: 'v8', japanese: 'そら', romaji: 'sora', english: 'sky', category: 'vocabulary', difficulty: 1 },
  { id: 'v9', japanese: 'うみ', romaji: 'umi', english: 'sea', category: 'vocabulary', difficulty: 1 },
  { id: 'v10', japanese: 'ともだち', romaji: 'tomodachi', english: 'friend', category: 'vocabulary', difficulty: 2 },
  { id: 'v11', japanese: 'せんせい', romaji: 'sensei', english: 'teacher', category: 'vocabulary', difficulty: 2 },
  { id: 'v12', japanese: 'がっこう', romaji: 'gakkou', english: 'school', category: 'vocabulary', difficulty: 2 },
  { id: 'v13', japanese: 'でんしゃ', romaji: 'densha', english: 'train', category: 'vocabulary', difficulty: 2 },
  { id: 'v14', japanese: 'しんぶん', romaji: 'shinbun', english: 'newspaper', category: 'vocabulary', difficulty: 2 },
  { id: 'v15', japanese: 'びょういん', romaji: 'byouin', english: 'hospital', category: 'vocabulary', difficulty: 2 },
];

// Verb exercises
const verbExercises: TypingExercise[] = [
  { id: 'vb1', japanese: 'たべます', romaji: 'tabemasu', english: 'to eat (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb2', japanese: 'のみます', romaji: 'nomimasu', english: 'to drink (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb3', japanese: 'いきます', romaji: 'ikimasu', english: 'to go (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb4', japanese: 'みます', romaji: 'mimasu', english: 'to see (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb5', japanese: 'ききます', romaji: 'kikimasu', english: 'to listen (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb6', japanese: 'よみます', romaji: 'yomimasu', english: 'to read (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb7', japanese: 'かきます', romaji: 'kakimasu', english: 'to write (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb8', japanese: 'はなします', romaji: 'hanashimasu', english: 'to speak (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb9', japanese: 'かいます', romaji: 'kaimasu', english: 'to buy (polite)', category: 'verbs', difficulty: 2 },
  { id: 'vb10', japanese: 'あります', romaji: 'arimasu', english: 'to exist (things)', category: 'verbs', difficulty: 2 },
];

// Phrase exercises
const phraseExercises: TypingExercise[] = [
  { id: 'p1', japanese: 'おはよう', romaji: 'ohayou', english: 'good morning', category: 'phrases', difficulty: 2 },
  { id: 'p2', japanese: 'こんにちは', romaji: 'konnichiha', english: 'hello', category: 'phrases', difficulty: 2 },
  { id: 'p3', japanese: 'こんばんは', romaji: 'konbanha', english: 'good evening', category: 'phrases', difficulty: 2 },
  { id: 'p4', japanese: 'ありがとう', romaji: 'arigatou', english: 'thank you', category: 'phrases', difficulty: 2 },
  { id: 'p5', japanese: 'すみません', romaji: 'sumimasen', english: 'excuse me', category: 'phrases', difficulty: 2 },
  { id: 'p6', japanese: 'おげんきですか', romaji: 'ogenkidesuka', english: 'how are you?', category: 'phrases', difficulty: 3 },
  { id: 'p7', japanese: 'よろしくおねがいします', romaji: 'yoroshikuonegaishimasu', english: 'nice to meet you', category: 'phrases', difficulty: 3 },
  { id: 'p8', japanese: 'いただきます', romaji: 'itadakimasu', english: 'bon appetit', category: 'phrases', difficulty: 2 },
  { id: 'p9', japanese: 'ごちそうさまでした', romaji: 'gochisousamadeshita', english: 'thank you for the meal', category: 'phrases', difficulty: 3 },
  { id: 'p10', japanese: 'おやすみなさい', romaji: 'oyasuminasai', english: 'good night', category: 'phrases', difficulty: 2 },
];

// All exercises combined
const allExercises: TypingExercise[] = [
  ...hiraganaExercises,
  ...katakanaExercises,
  ...vocabularyExercises,
  ...verbExercises,
  ...phraseExercises,
];

// Practice modes
type PracticeMode = 'english-to-jp' | 'audio-to-jp' | 'romaji-to-jp' | 'hiragana' | 'katakana' | 'vocabulary';

interface SessionResult {
  correct: number;
  total: number;
  mistakes: string[];
}

export default function TypingPracticePage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuthStore();
  const { speak, isSpeaking } = useTTS();

  // Input ref for wanakana binding
  const inputRef = useRef<HTMLInputElement>(null);

  // Practice state
  const [mode, setMode] = useState<PracticeMode>('english-to-jp');
  const [exercises, setExercises] = useState<TypingExercise[]>(allExercises);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [result, setResult] = useState<SessionResult>({ correct: 0, total: 0, mistakes: [] });
  const [showHint, setShowHint] = useState(false);

  const currentExercise = exercises[currentIndex];
  const progress = exercises.length > 0 ? ((currentIndex + 1) / exercises.length) * 100 : 0;

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  // Bind wanakana to input
  useEffect(() => {
    const input = inputRef.current;
    if (input && sessionActive && !showAnswer) {
      wanakana.bind(input, { IMEMode: true });
      return () => {
        wanakana.unbind(input);
      };
    }
  }, [sessionActive, showAnswer, currentIndex]);

  // Auto-play audio for audio mode
  useEffect(() => {
    if (sessionActive && mode === 'audio-to-jp' && currentExercise && !showAnswer) {
      setTimeout(() => {
        speak(currentExercise.japanese);
      }, 500);
    }
  }, [sessionActive, mode, currentExercise, showAnswer, speak]);

  // Start session
  const startSession = useCallback((selectedMode: PracticeMode) => {
    setMode(selectedMode);

    // Select exercises based on mode
    let exercisePool: TypingExercise[];
    switch (selectedMode) {
      case 'hiragana':
        exercisePool = hiraganaExercises;
        break;
      case 'katakana':
        exercisePool = katakanaExercises;
        break;
      case 'vocabulary':
        exercisePool = [...vocabularyExercises, ...verbExercises];
        break;
      default:
        exercisePool = allExercises;
    }

    // Shuffle and select 10 exercises
    const shuffled = [...exercisePool].sort(() => Math.random() - 0.5).slice(0, 10);
    setExercises(shuffled);
    setCurrentIndex(0);
    setUserInput('');
    setShowAnswer(false);
    setIsCorrect(null);
    setResult({ correct: 0, total: 0, mistakes: [] });
    setSessionActive(true);
    setShowHint(false);
  }, []);

  // Check answer
  const checkAnswer = useCallback(() => {
    if (!currentExercise) return;

    const normalizedInput = userInput.trim();
    const normalizedAnswer = currentExercise.japanese;

    // Check if correct (exact match)
    const correct = normalizedInput === normalizedAnswer;

    setIsCorrect(correct);
    setShowAnswer(true);
    setResult((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
      mistakes: correct ? prev.mistakes : [...prev.mistakes, currentExercise.japanese],
    }));
  }, [currentExercise, userInput]);

  // Next question
  const nextQuestion = useCallback(() => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserInput('');
      setShowAnswer(false);
      setIsCorrect(null);
      setShowHint(false);
      // Focus input
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      // Session complete
      setSessionActive(false);
    }
  }, [currentIndex, exercises.length]);

  // Play audio
  const playAudio = useCallback(() => {
    if (currentExercise) {
      speak(currentExercise.japanese);
    }
  }, [currentExercise, speak]);

  // Handle key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (showAnswer) {
        nextQuestion();
      } else if (userInput.trim()) {
        checkAnswer();
      }
    }
  };

  // Loading state
  if (authLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  // Mode selection
  if (!sessionActive && result.total === 0) {
    return (
      <AppShell>
        <div className="p-6 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/practice">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Keyboard className="h-6 w-6" />
                Typing Practice
              </h1>
              <p className="text-muted-foreground">Practice typing Japanese with romaji conversion</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Kana Practice Section */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-2">Kana Practice</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow border-pink-200 dark:border-pink-900"
                  onClick={() => startSession('hiragana')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">ひらがな Hiragana</CardTitle>
                    <CardDescription>Practice typing hiragana characters</CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow border-blue-200 dark:border-blue-900"
                  onClick={() => startSession('katakana')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">カタカナ Katakana</CardTitle>
                    <CardDescription>Practice typing katakana characters</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* General Practice Section */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground mb-2">General Practice</h2>
              <div className="grid gap-3">
                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => startSession('vocabulary')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">Vocabulary Practice</CardTitle>
                    <CardDescription>Type N5 vocabulary words and verbs</CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => startSession('english-to-jp')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">English → Japanese</CardTitle>
                    <CardDescription>See English and type the Japanese equivalent</CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => startSession('audio-to-jp')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Volume2 className="h-5 w-5" />
                      Dictation (Listen → Type)
                    </CardTitle>
                    <CardDescription>Hear the word and type what you hear</CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => startSession('romaji-to-jp')}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">Romaji → Kana</CardTitle>
                    <CardDescription>Convert romaji to hiragana/katakana</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">How it works</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Type using your keyboard - romaji automatically converts to hiragana</li>
                <li>• Example: type "ka" and it becomes "か"</li>
                <li>• Press Enter to check your answer</li>
                <li>• 10 questions per session</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  // Session complete
  if (!sessionActive && result.total > 0) {
    const accuracy = Math.round((result.correct / result.total) * 100);

    return (
      <AppShell>
        <div className="p-6 max-w-md mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="text-6xl mb-4">
                {accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}
              </div>
              <CardTitle className="text-2xl">Practice Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-green-500">{result.correct}</div>
                  <div className="text-sm text-muted-foreground">Correct</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-500">{result.total - result.correct}</div>
                  <div className="text-sm text-muted-foreground">Incorrect</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">{accuracy}%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>

              {result.mistakes.length > 0 && (
                <div className="bg-muted p-4 rounded-lg text-left">
                  <h3 className="font-medium mb-2">Review these:</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.mistakes.map((word, i) => (
                      <Badge key={i} variant="secondary" className="font-japanese text-lg">
                        {word}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="/practice">Back</Link>
                </Button>
                <Button className="flex-1" onClick={() => startSession(mode)}>
                  <RefreshCcw className="h-4 w-4 mr-1" />
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  // Active session
  return (
    <AppShell>
      <div className="p-6 max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSessionActive(false)}
          >
            <X className="h-4 w-4 mr-1" />
            Exit
          </Button>
          <Badge variant="secondary">
            {currentIndex + 1} / {exercises.length}
          </Badge>
          <Badge variant="outline">
            {mode === 'english-to-jp' ? 'EN→JP' : mode === 'audio-to-jp' ? '🔊→JP' : 'ROM→JP'}
          </Badge>
        </div>

        {/* Progress */}
        <Progress value={progress} className="h-2" />

        {/* Question Card */}
        {currentExercise && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{currentExercise.category}</Badge>
                {mode !== 'audio-to-jp' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowHint(!showHint)}
                  >
                    {showHint ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span className="ml-1 text-xs">Hint</span>
                  </Button>
                )}
              </div>

              {/* Prompt */}
              <div className="min-h-[80px] flex flex-col items-center justify-center py-4">
                {mode === 'audio-to-jp' ? (
                  <div className="space-y-4 text-center">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={playAudio}
                      disabled={isSpeaking}
                    >
                      <Volume2 className="h-6 w-6 mr-2" />
                      Play Audio
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Listen and type what you hear
                    </p>
                    {showHint && (
                      <p className="text-lg text-muted-foreground">
                        ({currentExercise.english})
                      </p>
                    )}
                  </div>
                ) : mode === 'english-to-jp' ? (
                  <div className="text-center">
                    <p className="text-2xl font-medium">{currentExercise.english}</p>
                    {showHint && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Romaji: {currentExercise.romaji}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-2xl font-mono">{currentExercise.romaji}</p>
                    {showHint && (
                      <p className="text-sm text-muted-foreground mt-2">
                        ({currentExercise.english})
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Input */}
              <div className="space-y-2">
                <Input
                  ref={inputRef}
                  placeholder="Type in hiragana..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={showAnswer}
                  className="text-2xl font-japanese text-center h-14"
                  autoFocus
                />
                {!showAnswer && (
                  <p className="text-xs text-center text-muted-foreground">
                    Type romaji and it converts to hiragana automatically
                  </p>
                )}
              </div>

              {/* Check button */}
              {!showAnswer && (
                <Button
                  className="w-full"
                  onClick={checkAnswer}
                  disabled={!userInput.trim()}
                >
                  Check Answer
                </Button>
              )}

              {/* Result feedback */}
              {showAnswer && (
                <div
                  className={cn(
                    'p-4 rounded-lg',
                    isCorrect
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : 'bg-red-100 dark:bg-red-900/30'
                  )}
                >
                  <div className="flex items-center gap-2 font-medium mb-2">
                    {isCorrect ? (
                      <>
                        <Check className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 dark:text-green-300">Correct!</span>
                      </>
                    ) : (
                      <>
                        <X className="h-5 w-5 text-red-600" />
                        <span className="text-red-700 dark:text-red-300">Not quite</span>
                      </>
                    )}
                  </div>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-muted-foreground">Answer: </span>
                      <span className="font-japanese text-lg">{currentExercise.japanese}</span>
                    </p>
                    <p className="text-muted-foreground">
                      ({currentExercise.romaji})
                    </p>
                  </div>
                </div>
              )}

              {/* Next button */}
              {showAnswer && (
                <Button className="w-full" onClick={nextQuestion}>
                  {currentIndex < exercises.length - 1 ? (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </>
                  ) : (
                    'See Results'
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Score */}
        <div className="text-center text-sm text-muted-foreground">
          Score: {result.correct} / {result.total} • Press Enter to continue
        </div>
      </div>
    </AppShell>
  );
}
