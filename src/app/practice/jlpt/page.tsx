'use client';

/**
 * JLPT N5 Mock Test Page
 *
 * Features:
 * - Timed practice tests
 * - Vocabulary, Grammar, Reading sections
 * - Score tracking and results breakdown
 */

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Clock, CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';

// Question types
interface QuizQuestion {
  id: string;
  type: 'vocabulary' | 'grammar' | 'reading';
  question: string;
  questionJp?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

// Sample N5 vocabulary questions
const vocabularyQuestions: QuizQuestion[] = [
  {
    id: 'v1',
    type: 'vocabulary',
    question: 'What is the meaning of 食べる (taberu)?',
    questionJp: '「食べる」の意味は何ですか？',
    options: ['To drink', 'To eat', 'To sleep', 'To walk'],
    correctIndex: 1,
    explanation: '食べる (taberu) means "to eat". It\'s an ichidan (ru-verb).',
  },
  {
    id: 'v2',
    type: 'vocabulary',
    question: 'What is the meaning of 大きい (ookii)?',
    questionJp: '「大きい」の意味は何ですか？',
    options: ['Small', 'Big', 'Long', 'Short'],
    correctIndex: 1,
    explanation: '大きい (ookii) means "big" or "large". It\'s an i-adjective.',
  },
  {
    id: 'v3',
    type: 'vocabulary',
    question: 'What is the reading of 学校?',
    options: ['がくこう', 'がっこう', 'かっこう', 'がこう'],
    correctIndex: 1,
    explanation: '学校 is read as がっこう (gakkou) meaning "school".',
  },
  {
    id: 'v4',
    type: 'vocabulary',
    question: 'Which word means "tomorrow"?',
    options: ['今日 (kyou)', '昨日 (kinou)', '明日 (ashita)', '毎日 (mainichi)'],
    correctIndex: 2,
    explanation: '明日 (ashita) means "tomorrow". 今日 is today, 昨日 is yesterday.',
  },
  {
    id: 'v5',
    type: 'vocabulary',
    question: 'What does 飲む (nomu) mean?',
    options: ['To eat', 'To read', 'To drink', 'To write'],
    correctIndex: 2,
    explanation: '飲む (nomu) means "to drink". It\'s a godan (u-verb).',
  },
  {
    id: 'v6',
    type: 'vocabulary',
    question: 'What is the meaning of 友達 (tomodachi)?',
    options: ['Teacher', 'Student', 'Friend', 'Family'],
    correctIndex: 2,
    explanation: '友達 (tomodachi) means "friend".',
  },
  {
    id: 'v7',
    type: 'vocabulary',
    question: 'Which kanji means "water"?',
    options: ['火', '土', '水', '金'],
    correctIndex: 2,
    explanation: '水 (mizu) means "water". 火 is fire, 土 is earth, 金 is gold/metal.',
  },
  {
    id: 'v8',
    type: 'vocabulary',
    question: 'What does 新しい (atarashii) mean?',
    options: ['Old', 'New', 'Expensive', 'Cheap'],
    correctIndex: 1,
    explanation: '新しい (atarashii) means "new". The opposite is 古い (furui) - old.',
  },
];

// Sample N5 grammar questions
const grammarQuestions: QuizQuestion[] = [
  {
    id: 'g1',
    type: 'grammar',
    question: 'Complete: 私___学生です。(I am a student)',
    options: ['を', 'に', 'は', 'で'],
    correctIndex: 2,
    explanation: 'は (wa) is the topic marker. 私は学生です means "I am a student".',
  },
  {
    id: 'g2',
    type: 'grammar',
    question: 'Which is the て-form of 食べる?',
    options: ['食べた', '食べて', '食べない', '食べます'],
    correctIndex: 1,
    explanation: '食べて is the te-form. For ichidan verbs, replace る with て.',
  },
  {
    id: 'g3',
    type: 'grammar',
    question: 'Complete: りんご___食べました。(I ate an apple)',
    options: ['は', 'を', 'が', 'に'],
    correctIndex: 1,
    explanation: 'を (o) marks the direct object. りんごを食べました = I ate an apple.',
  },
  {
    id: 'g4',
    type: 'grammar',
    question: 'How do you say "Please eat" politely?',
    options: ['食べる', '食べて', '食べてください', '食べます'],
    correctIndex: 2,
    explanation: 'てください is the polite request form. 食べてください = Please eat.',
  },
  {
    id: 'g5',
    type: 'grammar',
    question: 'Complete: 日本___行きたいです。(I want to go to Japan)',
    options: ['を', 'で', 'に', 'は'],
    correctIndex: 2,
    explanation: 'に (ni) marks the destination with movement verbs. 日本に行く = go to Japan.',
  },
  {
    id: 'g6',
    type: 'grammar',
    question: 'Which shows negative past tense of 食べる?',
    options: ['食べない', '食べなかった', '食べません', '食べませんでした'],
    correctIndex: 1,
    explanation: '食べなかった is the plain negative past. For polite, use 食べませんでした.',
  },
  {
    id: 'g7',
    type: 'grammar',
    question: 'Complete: 映画___見ました。(I watched a movie)',
    options: ['に', 'を', 'で', 'は'],
    correctIndex: 1,
    explanation: 'を (o) marks the direct object of 見る. 映画を見る = watch a movie.',
  },
  {
    id: 'g8',
    type: 'grammar',
    question: 'How do you make a verb negative in plain form?',
    options: ['Add ない', 'Add ます', 'Add た', 'Add て'],
    correctIndex: 0,
    explanation: 'Plain negative uses ない. 食べる→食べない, 行く→行かない.',
  },
];

// Sample N5 reading questions
const readingQuestions: QuizQuestion[] = [
  {
    id: 'r1',
    type: 'reading',
    question: 'Read: 今日は天気がいいです。What is the sentence about?',
    questionJp: '今日は天気がいいです。',
    options: ['Food', 'Weather', 'School', 'Work'],
    correctIndex: 1,
    explanation: '天気 (tenki) means weather. The sentence says "The weather is nice today."',
  },
  {
    id: 'r2',
    type: 'reading',
    question: 'Read: 私は毎日コーヒーを飲みます。What do they do every day?',
    questionJp: '私は毎日コーヒーを飲みます。',
    options: ['Eat rice', 'Drink coffee', 'Go to work', 'Study Japanese'],
    correctIndex: 1,
    explanation: 'コーヒーを飲みます means "drink coffee". 毎日 means "every day".',
  },
  {
    id: 'r3',
    type: 'reading',
    question: 'Read: 駅は左にあります。Where is the station?',
    questionJp: '駅は左にあります。',
    options: ['On the right', 'On the left', 'Straight ahead', 'Behind'],
    correctIndex: 1,
    explanation: '左 (hidari) means left. 駅は左にあります = The station is on the left.',
  },
  {
    id: 'r4',
    type: 'reading',
    question: 'Read: この本は三千円です。How much is the book?',
    questionJp: 'この本は三千円です。',
    options: ['1000 yen', '2000 yen', '3000 yen', '5000 yen'],
    correctIndex: 2,
    explanation: '三千円 (sanzen en) is 3000 yen. 三 = 3, 千 = thousand.',
  },
];

// Test configuration
const TEST_TIME_MINUTES = 15;
const QUESTIONS_PER_SECTION = 5;

type TestSection = 'vocabulary' | 'grammar' | 'reading';
type TestState = 'intro' | 'test' | 'results';

export default function JLPTMockTestPage() {
  const [testState, setTestState] = useState<TestState>('intro');
  const [currentSection, setCurrentSection] = useState<TestSection>('vocabulary');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeRemaining, setTimeRemaining] = useState(TEST_TIME_MINUTES * 60);
  const [showExplanation, setShowExplanation] = useState(false);

  // Get questions for current section
  const getQuestions = useCallback((section: TestSection): QuizQuestion[] => {
    switch (section) {
      case 'vocabulary':
        return vocabularyQuestions.slice(0, QUESTIONS_PER_SECTION);
      case 'grammar':
        return grammarQuestions.slice(0, QUESTIONS_PER_SECTION);
      case 'reading':
        return readingQuestions.slice(0, QUESTIONS_PER_SECTION);
    }
  }, []);

  const questions = getQuestions(currentSection);
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = QUESTIONS_PER_SECTION * 3; // 3 sections

  // Timer
  useEffect(() => {
    if (testState !== 'test') return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setTestState('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testState]);

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Start test
  const startTest = () => {
    setTestState('test');
    setCurrentSection('vocabulary');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setTimeRemaining(TEST_TIME_MINUTES * 60);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  // Submit answer and move to next
  const submitAnswer = () => {
    if (selectedAnswer === null) return;

    // Save answer
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: selectedAnswer,
    }));

    setShowExplanation(true);
  };

  // Move to next question
  const nextQuestion = () => {
    setShowExplanation(false);
    setSelectedAnswer(null);

    if (currentQuestionIndex < QUESTIONS_PER_SECTION - 1) {
      // Next question in section
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (currentSection === 'vocabulary') {
      // Move to grammar section
      setCurrentSection('grammar');
      setCurrentQuestionIndex(0);
    } else if (currentSection === 'grammar') {
      // Move to reading section
      setCurrentSection('reading');
      setCurrentQuestionIndex(0);
    } else {
      // Test complete
      setTestState('results');
    }
  };

  // Calculate scores
  const calculateScores = () => {
    const sections: TestSection[] = ['vocabulary', 'grammar', 'reading'];
    const scores: Record<TestSection, { correct: number; total: number }> = {
      vocabulary: { correct: 0, total: QUESTIONS_PER_SECTION },
      grammar: { correct: 0, total: QUESTIONS_PER_SECTION },
      reading: { correct: 0, total: QUESTIONS_PER_SECTION },
    };

    sections.forEach((section) => {
      const sectionQuestions = getQuestions(section);
      sectionQuestions.forEach((q) => {
        if (answers[q.id] === q.correctIndex) {
          scores[section].correct++;
        }
      });
    });

    const totalCorrect = scores.vocabulary.correct + scores.grammar.correct + scores.reading.correct;
    const percentage = Math.round((totalCorrect / totalQuestions) * 100);

    return { scores, totalCorrect, percentage };
  };

  // Progress calculation
  const getProgress = () => {
    const sectionIndex = { vocabulary: 0, grammar: 1, reading: 2 }[currentSection];
    const completed = sectionIndex * QUESTIONS_PER_SECTION + currentQuestionIndex;
    return (completed / totalQuestions) * 100;
  };

  // Intro screen
  if (testState === 'intro') {
    return (
      <div className="container max-w-2xl mx-auto py-8 px-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">JLPT N5 Mock Test</CardTitle>
            <CardDescription>
              Test your Japanese skills with this practice exam
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Time Limit</p>
                  <p className="text-sm text-muted-foreground">{TEST_TIME_MINUTES} minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Trophy className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Questions</p>
                  <p className="text-sm text-muted-foreground">{totalQuestions} questions (3 sections)</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium">Test Sections:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>1. Vocabulary (語彙) - {QUESTIONS_PER_SECTION} questions</li>
                <li>2. Grammar (文法) - {QUESTIONS_PER_SECTION} questions</li>
                <li>3. Reading (読解) - {QUESTIONS_PER_SECTION} questions</li>
              </ul>
            </div>

            <Button onClick={startTest} className="w-full" size="lg">
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results screen
  if (testState === 'results') {
    const { scores, totalCorrect, percentage } = calculateScores();
    const passed = percentage >= 60;

    return (
      <div className="container max-w-2xl mx-auto py-8 px-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Test Results</CardTitle>
            <div className={cn(
              'text-6xl font-bold mt-4',
              passed ? 'text-green-600' : 'text-red-600'
            )}>
              {percentage}%
            </div>
            <Badge variant={passed ? 'default' : 'destructive'} className="mt-2">
              {passed ? 'PASSED' : 'NEEDS PRACTICE'}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center text-muted-foreground">
              You got {totalCorrect} out of {totalQuestions} questions correct
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Section Breakdown:</h3>

              {/* Vocabulary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Vocabulary (語彙)</span>
                  <span>{scores.vocabulary.correct}/{scores.vocabulary.total}</span>
                </div>
                <Progress
                  value={(scores.vocabulary.correct / scores.vocabulary.total) * 100}
                  className="h-2"
                />
              </div>

              {/* Grammar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Grammar (文法)</span>
                  <span>{scores.grammar.correct}/{scores.grammar.total}</span>
                </div>
                <Progress
                  value={(scores.grammar.correct / scores.grammar.total) * 100}
                  className="h-2"
                />
              </div>

              {/* Reading */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Reading (読解)</span>
                  <span>{scores.reading.correct}/{scores.reading.total}</span>
                </div>
                <Progress
                  value={(scores.reading.correct / scores.reading.total) * 100}
                  className="h-2"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={startTest} variant="outline" className="flex-1">
                <RotateCcw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
              <Button onClick={() => setTestState('intro')} className="flex-1">
                Back to Start
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Test screen
  return (
    <div className="container max-w-2xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <Badge variant="outline" className="mb-1">
            {currentSection.charAt(0).toUpperCase() + currentSection.slice(1)}
          </Badge>
          <p className="text-sm text-muted-foreground">
            Question {currentQuestionIndex + 1} of {QUESTIONS_PER_SECTION}
          </p>
        </div>
        <div className={cn(
          'flex items-center gap-2 text-lg font-mono',
          timeRemaining < 60 && 'text-red-600'
        )}>
          <Clock className="h-5 w-5" />
          {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Progress */}
      <Progress value={getProgress()} className="h-2 mb-6" />

      {/* Question Card */}
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Question */}
          <div className="space-y-2">
            <h2 className="text-lg font-medium">{currentQuestion.question}</h2>
            {currentQuestion.questionJp && (
              <p className="text-xl font-japanese text-muted-foreground">
                {currentQuestion.questionJp}
              </p>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctIndex;
              const showResult = showExplanation;

              return (
                <button
                  key={index}
                  onClick={() => !showExplanation && setSelectedAnswer(index)}
                  disabled={showExplanation}
                  className={cn(
                    'w-full p-4 rounded-lg border text-left transition-colors',
                    'flex items-center gap-3',
                    !showResult && isSelected && 'border-primary bg-primary/5',
                    !showResult && !isSelected && 'hover:border-muted-foreground/50',
                    showResult && isCorrect && 'border-green-500 bg-green-50 dark:bg-green-950',
                    showResult && isSelected && !isCorrect && 'border-red-500 bg-red-50 dark:bg-red-950',
                    showExplanation && 'cursor-default'
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0',
                    !showResult && isSelected && 'border-primary bg-primary text-primary-foreground',
                    showResult && isCorrect && 'border-green-500 bg-green-500 text-white',
                    showResult && isSelected && !isCorrect && 'border-red-500 bg-red-500 text-white'
                  )}>
                    {showResult && isCorrect && <CheckCircle className="h-5 w-5" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5" />}
                    {!showResult && String.fromCharCode(65 + index)}
                  </div>
                  <span className="flex-1">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && currentQuestion.explanation && (
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-1">Explanation:</p>
              <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3">
            {!showExplanation ? (
              <Button
                onClick={submitAnswer}
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={nextQuestion}>
                {currentQuestionIndex < QUESTIONS_PER_SECTION - 1 || currentSection !== 'reading'
                  ? 'Next Question'
                  : 'See Results'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
