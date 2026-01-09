'use client';

/**
 * Practice Page - Interactive quizzes and exercises
 *
 * Supports multiple practice modes:
 * - JP → EN translation
 * - EN → JP translation (with romaji → kana conversion)
 * - Particle fill-in
 * - Multiple choice
 * - Listening comprehension
 */

import { useEffect, useState, useCallback, Suspense, useMemo, useRef } from 'react';
import * as wanakana from 'wanakana';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore, useShowRomaji, useShowFurigana } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { ChunkDisplay } from '@/components/common/ChunkDisplay';
import { useTTS } from '@/lib/tts';
import { PracticeQuestion, JapaneseSentence } from '@/types/content';
import {
  Target,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  Volume2,
  RefreshCcw,
  Trophy,
  BookOpen,
  Languages,
  Headphones,
  Keyboard,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Practice mode configurations
const practiceModes = [
  {
    id: 'mixed',
    title: 'Mixed Practice',
    description: 'A variety of question types',
    icon: Target,
    color: 'purple',
  },
  {
    id: 'translation',
    title: 'Translation',
    description: 'JP → EN and EN → JP',
    icon: Languages,
    color: 'blue',
  },
  {
    id: 'listening',
    title: 'Listening',
    description: 'Audio comprehension',
    icon: Headphones,
    color: 'green',
  },
  {
    id: 'typing',
    title: 'Typing',
    description: 'Type answers in Japanese',
    icon: Keyboard,
    color: 'orange',
  },
];

// Sample practice questions (would come from content in production)
const sampleQuestions: PracticeQuestion[] = [
  {
    id: 'q1',
    type: 'jp-to-en',
    prompt: {
      id: 'q1-prompt',
      chunks: [
        { jp: 'おはよう', romaji: 'ohayou', gloss: 'good morning', pos: 'other' },
        { jp: 'ございます', romaji: 'gozaimasu', gloss: '(polite)', pos: 'aux' },
      ],
      english: 'Good morning (polite)',
      fullRomaji: 'ohayou gozaimasu',
    },
    correctAnswers: ['good morning'],
    acceptableAnswers: ['good morning polite', 'polite good morning'],
    difficulty: 1,
    category: 'phrases',
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    prompt: 'How do you say "Thank you" politely?',
    correctAnswers: ['arigatou gozaimasu'],
    wrongOptions: ['sumimasen', 'gomen nasai', 'onegai shimasu'],
    difficulty: 1,
    category: 'phrases',
  },
  {
    id: 'q3',
    type: 'particle-fill',
    prompt: {
      id: 'q3-prompt',
      chunks: [
        { jp: '私', romaji: 'watashi', furigana: 'わたし', gloss: 'I', pos: 'noun' },
        { jp: '___', romaji: '?', pos: 'particle' },
        { jp: '学生', romaji: 'gakusei', furigana: 'がくせい', gloss: 'student', pos: 'noun' },
        { jp: 'です', romaji: 'desu', gloss: 'am', pos: 'aux' },
      ],
      english: 'I am a student.',
      fullRomaji: 'watashi ___ gakusei desu',
    },
    correctAnswers: ['は', 'wa'],
    wrongOptions: ['が', 'を', 'に'],
    difficulty: 1,
    category: 'particles',
  },
  {
    id: 'q4',
    type: 'en-to-jp',
    prompt: 'Thank you very much',
    correctAnswers: ['arigatou gozaimasu', 'ありがとうございます'],
    acceptableAnswers: ['arigatou', 'ありがとう'],
    hints: ['Polite form uses ございます'],
    difficulty: 2,
    category: 'phrases',
  },
  {
    id: 'q5',
    type: 'jp-to-en',
    prompt: {
      id: 'q5-prompt',
      chunks: [
        { jp: 'すみません', romaji: 'sumimasen', gloss: 'excuse me', pos: 'other' },
      ],
      english: 'Excuse me / Sorry',
      fullRomaji: 'sumimasen',
    },
    correctAnswers: ['excuse me', 'sorry', "i'm sorry"],
    difficulty: 1,
    category: 'phrases',
  },
];

// Practice session results
interface SessionResult {
  totalQuestions: number;
  correct: number;
  incorrect: number;
  skipped: number;
  timeSpent: number; // seconds
}

function PracticePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') || null;
  const lessonId = searchParams.get('lesson');

  const { user, isLoading: authLoading } = useAuthStore();
  const showRomaji = useShowRomaji();
  const showFurigana = useShowFurigana();
  const { speak, isSpeaking } = useTTS();

  // Ref for Japanese input (wanakana binding)
  const japaneseInputRef = useRef<HTMLInputElement>(null);

  // Practice state
  const [questions] = useState<PracticeQuestion[]>(sampleQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [results, setResults] = useState<{ correct: boolean; skipped: boolean }[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [startTime] = useState(Date.now());

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  // Memoize shuffled options to prevent re-shuffling on every render
  const shuffledMultipleChoiceOptions = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'multiple-choice' || !currentQuestion.wrongOptions) {
      return [];
    }
    const options = [...currentQuestion.correctAnswers, ...currentQuestion.wrongOptions];
    // Fisher-Yates shuffle with seed based on question id for consistency
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor((i + 1) * (currentQuestion.id.charCodeAt(0) % 100) / 100);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [currentQuestion?.id, currentQuestion?.type, currentQuestion?.correctAnswers, currentQuestion?.wrongOptions]);

  const shuffledParticleOptions = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'particle-fill' || !currentQuestion.wrongOptions) {
      return [];
    }
    const options = [...currentQuestion.correctAnswers.slice(0, 1), ...currentQuestion.wrongOptions];
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor((i + 1) * (currentQuestion.id.charCodeAt(0) % 100) / 100);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [currentQuestion?.id, currentQuestion?.type, currentQuestion?.correctAnswers, currentQuestion?.wrongOptions]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  // Bind wanakana for Japanese input (romaji → hiragana conversion)
  useEffect(() => {
    const input = japaneseInputRef.current;
    const isJapaneseInput = currentQuestion?.type === 'en-to-jp';

    if (input && isJapaneseInput && !showResult) {
      wanakana.bind(input, { IMEMode: true });
      return () => {
        wanakana.unbind(input);
      };
    }
  }, [currentQuestion?.type, showResult, currentIndex]);

  // Check answer
  const checkAnswer = useCallback(() => {
    if (!currentQuestion) return;

    const answer = userAnswer.toLowerCase().trim();
    const correct =
      currentQuestion.correctAnswers.some((a) => a.toLowerCase() === answer) ||
      (currentQuestion.acceptableAnswers?.some((a) => a.toLowerCase() === answer) ?? false);

    setIsCorrect(correct);
    setShowResult(true);
    setResults((prev) => [...prev, { correct, skipped: false }]);
  }, [currentQuestion, userAnswer]);

  // Handle multiple choice selection
  const handleOptionSelect = useCallback(
    (option: string) => {
      if (showResult) return;

      setSelectedOption(option);
      const correct = currentQuestion?.correctAnswers.includes(option) ?? false;
      setIsCorrect(correct);
      setShowResult(true);
      setResults((prev) => [...prev, { correct, skipped: false }]);
    },
    [currentQuestion, showResult]
  );

  // Go to next question
  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setShowResult(false);
      setSelectedOption(null);
    } else {
      setSessionComplete(true);
    }
  }, [currentIndex, questions.length]);

  // Skip question
  const skipQuestion = useCallback(() => {
    setResults((prev) => [...prev, { correct: false, skipped: true }]);
    nextQuestion();
  }, [nextQuestion]);

  // Speak Japanese text
  const handleSpeak = useCallback(() => {
    if (!currentQuestion) return;

    if (typeof currentQuestion.prompt === 'object' && 'chunks' in currentQuestion.prompt) {
      const text = currentQuestion.prompt.chunks.map((c) => c.jp).join('');
      speak(text);
    }
  }, [currentQuestion, speak]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      if (e.key === 'Enter' && showResult) {
        e.preventDefault();
        nextQuestion();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        skipQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResult, nextQuestion, skipQuestion]);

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

  // Mode selection (if no mode specified)
  if (!mode) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Target className="h-8 w-8" />
              Practice
            </h1>
            <p className="text-muted-foreground">
              Choose a practice mode to test your knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {practiceModes.map((pm) => (
              <Card
                key={pm.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => router.push(`/practice?mode=${pm.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-${pm.color}-100 dark:bg-${pm.color}-900`}>
                      <pm.icon className={`h-6 w-6 text-${pm.color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{pm.title}</h3>
                      <p className="text-sm text-muted-foreground">{pm.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <BookOpen className="h-10 w-10 text-muted-foreground" />
                <div>
                  <h3 className="font-semibold">Lesson-Based Practice</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete a lesson first to unlock targeted practice for that content.
                  </p>
                </div>
                <Button variant="outline" asChild className="ml-auto">
                  <Link href="/learn">Go to Lessons</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  // Session complete
  if (sessionComplete) {
    const correct = results.filter((r) => r.correct).length;
    const skipped = results.filter((r) => r.skipped).length;
    const incorrect = results.length - correct - skipped;
    const accuracy = Math.round((correct / results.length) * 100);
    const timeSpent = Math.round((Date.now() - startTime) / 1000);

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
                  <div className="text-3xl font-bold text-green-500">{correct}</div>
                  <div className="text-sm text-muted-foreground">Correct</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-500">{incorrect}</div>
                  <div className="text-sm text-muted-foreground">Incorrect</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">{accuracy}%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg text-sm">
                <p>Time: {Math.floor(timeSpent / 60)}m {timeSpent % 60}s</p>
                {skipped > 0 && <p>Skipped: {skipped}</p>}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
                <Button className="flex-1" onClick={() => window.location.reload()}>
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

  // Active practice session
  return (
    <AppShell>
      <div className="p-6 max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/practice" className="gap-1">
              <X className="h-4 w-4" />
              Exit
            </Link>
          </Button>
          <Badge variant="secondary">
            {currentIndex + 1} / {questions.length}
          </Badge>
          <Button variant="ghost" size="sm" onClick={skipQuestion}>
            Skip
          </Button>
        </div>

        {/* Progress */}
        <Progress value={progress} className="h-2" />

        {/* Question card */}
        {currentQuestion && (
          <Card>
            <CardHeader>
              <Badge variant="outline" className="w-fit mb-2">
                {currentQuestion.type.replace('-', ' → ')}
              </Badge>

              {/* Question prompt */}
              <div className="min-h-[100px] flex items-center justify-center py-4">
                {typeof currentQuestion.prompt === 'string' ? (
                  <p className="text-xl text-center">{currentQuestion.prompt}</p>
                ) : (
                  <div className="text-center space-y-4">
                    <ChunkDisplay
                      chunks={currentQuestion.prompt.chunks}
                      size="lg"
                      showRomaji={showRomaji}
                      showFurigana={showFurigana}
                    />
                    {currentQuestion.type !== 'jp-to-en' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSpeak}
                        disabled={isSpeaking}
                      >
                        <Volume2 className="h-4 w-4 mr-1" />
                        Listen
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Multiple choice options */}
              {currentQuestion.type === 'multiple-choice' && currentQuestion.wrongOptions && (
                <div className="grid grid-cols-2 gap-2">
                  {shuffledMultipleChoiceOptions.map((option) => (
                      <Button
                        key={option}
                        variant={
                          showResult
                            ? currentQuestion.correctAnswers.includes(option)
                              ? 'default'
                              : selectedOption === option
                              ? 'destructive'
                              : 'outline'
                            : selectedOption === option
                            ? 'secondary'
                            : 'outline'
                        }
                        className={cn(
                          'h-auto py-3 px-4 text-left justify-start',
                          showResult &&
                            currentQuestion.correctAnswers.includes(option) &&
                            'bg-green-500 hover:bg-green-600'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={showResult}
                      >
                        {option}
                      </Button>
                    ))}
                </div>
              )}

              {/* Particle fill options */}
              {currentQuestion.type === 'particle-fill' && currentQuestion.wrongOptions && (
                <div className="flex gap-2 justify-center flex-wrap">
                  {shuffledParticleOptions.map((option) => (
                      <Button
                        key={option}
                        variant={
                          showResult
                            ? currentQuestion.correctAnswers.includes(option)
                              ? 'default'
                              : selectedOption === option
                              ? 'destructive'
                              : 'outline'
                            : selectedOption === option
                            ? 'secondary'
                            : 'outline'
                        }
                        size="lg"
                        className={cn(
                          'text-2xl font-japanese min-w-[60px]',
                          showResult &&
                            currentQuestion.correctAnswers.includes(option) &&
                            'bg-green-500 hover:bg-green-600'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={showResult}
                      >
                        {option}
                      </Button>
                    ))}
                </div>
              )}

              {/* Text input for translation */}
              {(currentQuestion.type === 'jp-to-en' || currentQuestion.type === 'en-to-jp') && (
                <div className="space-y-3">
                  <Input
                    ref={currentQuestion.type === 'en-to-jp' ? japaneseInputRef : undefined}
                    placeholder={
                      currentQuestion.type === 'jp-to-en'
                        ? 'Type the English translation...'
                        : 'Type in romaji (converts to hiragana)...'
                    }
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !showResult) {
                        checkAnswer();
                      }
                    }}
                    disabled={showResult}
                    className={cn(
                      'text-lg',
                      currentQuestion.type === 'en-to-jp' && 'font-japanese'
                    )}
                    autoFocus
                  />
                  {!showResult && (
                    <Button className="w-full" onClick={checkAnswer} disabled={!userAnswer.trim()}>
                      Check Answer
                    </Button>
                  )}
                </div>
              )}

              {/* Result feedback */}
              {showResult && (
                <div
                  className={cn(
                    'p-4 rounded-lg',
                    isCorrect
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                  )}
                >
                  <div className="flex items-center gap-2 font-medium mb-1">
                    {isCorrect ? (
                      <>
                        <Check className="h-5 w-5" />
                        Correct!
                      </>
                    ) : (
                      <>
                        <X className="h-5 w-5" />
                        Not quite
                      </>
                    )}
                  </div>
                  {!isCorrect && (
                    <p className="text-sm">
                      Correct answer: <strong>{currentQuestion.correctAnswers[0]}</strong>
                    </p>
                  )}
                  {currentQuestion.explanation && (
                    <p className="text-sm mt-2">{currentQuestion.explanation}</p>
                  )}
                </div>
              )}

              {/* Next button */}
              {showResult && (
                <Button className="w-full" onClick={nextQuestion}>
                  {currentIndex < questions.length - 1 ? (
                    <>
                      Next Question
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </>
                  ) : (
                    <>
                      See Results
                      <Trophy className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Keyboard hint */}
        <div className="text-center text-sm text-muted-foreground">
          Enter to check/continue · S to skip
        </div>
      </div>
    </AppShell>
  );
}

// Loading fallback
function PracticeLoading() {
  return (
    <AppShell>
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse">Loading practice...</div>
      </div>
    </AppShell>
  );
}

// Wrap with Suspense for useSearchParams
export default function PracticePage() {
  return (
    <Suspense fallback={<PracticeLoading />}>
      <PracticePageContent />
    </Suspense>
  );
}
