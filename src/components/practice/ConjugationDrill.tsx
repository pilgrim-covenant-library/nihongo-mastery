'use client';

/**
 * ConjugationDrill Component
 *
 * Interactive practice for Japanese verb conjugation.
 * Supports different verb types (ichidan, godan, irregular)
 * and various conjugation forms (masu, te, past, negative).
 */

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import * as wanakana from 'wanakana';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Check, X, RefreshCcw, Volume2, ChevronRight } from 'lucide-react';
import { useTTS } from '@/lib/tts';

// Verb types
type VerbType = 'ichidan' | 'godan' | 'irregular';

// Conjugation forms to practice
type ConjugationForm =
  | 'masu'         // polite present/future
  | 'masen'        // polite negative
  | 'mashita'      // polite past
  | 'masendeshita' // polite past negative
  | 'te'           // te-form
  | 'ta'           // plain past
  | 'nai'          // plain negative
  | 'nakatta';     // plain past negative

// Verb data structure
interface Verb {
  id: string;
  dictionary: string;     // dictionary form (e.g., たべる)
  reading: string;        // hiragana reading
  meaning: string;        // English meaning
  type: VerbType;
  group?: string;         // for godan: u, ku, gu, su, tsu, nu, bu, mu, ru
}

// Conjugation question
interface ConjugationQuestion {
  verb: Verb;
  targetForm: ConjugationForm;
  correctAnswer: string;
}

// Conjugation form display info
const formInfo: Record<ConjugationForm, { name: string; example: string; description: string }> = {
  masu: { name: 'ます form', example: '食べます', description: 'Polite present/future' },
  masen: { name: 'ません form', example: '食べません', description: 'Polite negative' },
  mashita: { name: 'ました form', example: '食べました', description: 'Polite past' },
  masendeshita: { name: 'ませんでした', example: '食べませんでした', description: 'Polite past negative' },
  te: { name: 'て form', example: '食べて', description: 'Connective form' },
  ta: { name: 'た form', example: '食べた', description: 'Plain past' },
  nai: { name: 'ない form', example: '食べない', description: 'Plain negative' },
  nakatta: { name: 'なかった form', example: '食べなかった', description: 'Plain past negative' },
};

// Sample verbs for practice
const practiceVerbs: Verb[] = [
  // Ichidan verbs (ru-verbs)
  { id: 'v-taberu', dictionary: '食べる', reading: 'たべる', meaning: 'to eat', type: 'ichidan' },
  { id: 'v-miru', dictionary: '見る', reading: 'みる', meaning: 'to see', type: 'ichidan' },
  { id: 'v-okiru', dictionary: '起きる', reading: 'おきる', meaning: 'to wake up', type: 'ichidan' },
  { id: 'v-neru', dictionary: '寝る', reading: 'ねる', meaning: 'to sleep', type: 'ichidan' },
  { id: 'v-ireru', dictionary: '入れる', reading: 'いれる', meaning: 'to put in', type: 'ichidan' },
  { id: 'v-deru', dictionary: '出る', reading: 'でる', meaning: 'to exit', type: 'ichidan' },
  { id: 'v-oshieru', dictionary: '教える', reading: 'おしえる', meaning: 'to teach', type: 'ichidan' },

  // Godan verbs (u-verbs)
  { id: 'v-iku', dictionary: '行く', reading: 'いく', meaning: 'to go', type: 'godan', group: 'ku' },
  { id: 'v-kaku', dictionary: '書く', reading: 'かく', meaning: 'to write', type: 'godan', group: 'ku' },
  { id: 'v-oyogu', dictionary: '泳ぐ', reading: 'およぐ', meaning: 'to swim', type: 'godan', group: 'gu' },
  { id: 'v-hanasu', dictionary: '話す', reading: 'はなす', meaning: 'to speak', type: 'godan', group: 'su' },
  { id: 'v-matsu', dictionary: '待つ', reading: 'まつ', meaning: 'to wait', type: 'godan', group: 'tsu' },
  { id: 'v-nomu', dictionary: '飲む', reading: 'のむ', meaning: 'to drink', type: 'godan', group: 'mu' },
  { id: 'v-asobu', dictionary: '遊ぶ', reading: 'あそぶ', meaning: 'to play', type: 'godan', group: 'bu' },
  { id: 'v-kaeru', dictionary: '帰る', reading: 'かえる', meaning: 'to return', type: 'godan', group: 'ru' },
  { id: 'v-kau', dictionary: '買う', reading: 'かう', meaning: 'to buy', type: 'godan', group: 'u' },
  { id: 'v-yomu', dictionary: '読む', reading: 'よむ', meaning: 'to read', type: 'godan', group: 'mu' },

  // Irregular verbs
  { id: 'v-suru', dictionary: 'する', reading: 'する', meaning: 'to do', type: 'irregular' },
  { id: 'v-kuru', dictionary: '来る', reading: 'くる', meaning: 'to come', type: 'irregular' },
];

// Conjugation rules
function conjugateVerb(verb: Verb, form: ConjugationForm): string {
  const { reading, type, group } = verb;

  // Get stem for ichidan verbs (drop る)
  const ichidanStem = reading.slice(0, -1);

  // Get stem for godan verbs (varies by ending)
  const godanStems: Record<string, Record<string, string>> = {
    u: { masu: 'い', te: 'っ', nai: 'わ' },
    ku: { masu: 'き', te: 'い', nai: 'か' },
    gu: { masu: 'ぎ', te: 'い', nai: 'が' },
    su: { masu: 'し', te: 'し', nai: 'さ' },
    tsu: { masu: 'ち', te: 'っ', nai: 'た' },
    nu: { masu: 'に', te: 'ん', nai: 'な' },
    bu: { masu: 'び', te: 'ん', nai: 'ば' },
    mu: { masu: 'み', te: 'ん', nai: 'ま' },
    ru: { masu: 'り', te: 'っ', nai: 'ら' },
  };

  const godanBase = reading.slice(0, -1);

  // Handle irregular verbs first
  if (type === 'irregular') {
    if (reading === 'する') {
      switch (form) {
        case 'masu': return 'します';
        case 'masen': return 'しません';
        case 'mashita': return 'しました';
        case 'masendeshita': return 'しませんでした';
        case 'te': return 'して';
        case 'ta': return 'した';
        case 'nai': return 'しない';
        case 'nakatta': return 'しなかった';
      }
    }
    if (reading === 'くる') {
      switch (form) {
        case 'masu': return 'きます';
        case 'masen': return 'きません';
        case 'mashita': return 'きました';
        case 'masendeshita': return 'きませんでした';
        case 'te': return 'きて';
        case 'ta': return 'きた';
        case 'nai': return 'こない';
        case 'nakatta': return 'こなかった';
      }
    }
  }

  // Handle ichidan verbs
  if (type === 'ichidan') {
    switch (form) {
      case 'masu': return ichidanStem + 'ます';
      case 'masen': return ichidanStem + 'ません';
      case 'mashita': return ichidanStem + 'ました';
      case 'masendeshita': return ichidanStem + 'ませんでした';
      case 'te': return ichidanStem + 'て';
      case 'ta': return ichidanStem + 'た';
      case 'nai': return ichidanStem + 'ない';
      case 'nakatta': return ichidanStem + 'なかった';
    }
  }

  // Handle godan verbs
  if (type === 'godan' && group) {
    const stems = godanStems[group];

    // Special case: 行く uses って, not いって
    if (reading === 'いく') {
      switch (form) {
        case 'masu': return 'いきます';
        case 'masen': return 'いきません';
        case 'mashita': return 'いきました';
        case 'masendeshita': return 'いきませんでした';
        case 'te': return 'いって';
        case 'ta': return 'いった';
        case 'nai': return 'いかない';
        case 'nakatta': return 'いかなかった';
      }
    }

    switch (form) {
      case 'masu': return godanBase + stems.masu + 'ます';
      case 'masen': return godanBase + stems.masu + 'ません';
      case 'mashita': return godanBase + stems.masu + 'ました';
      case 'masendeshita': return godanBase + stems.masu + 'ませんでした';
      case 'te': {
        if (group === 'ku') return godanBase + stems.te + 'て';
        if (group === 'gu') return godanBase + stems.te + 'で';
        if (group === 'su') return godanBase + stems.te + 'て';
        if (['nu', 'bu', 'mu'].includes(group)) return godanBase + stems.te + 'で';
        return godanBase + stems.te + 'て';
      }
      case 'ta': {
        if (group === 'ku') return godanBase + stems.te + 'た';
        if (group === 'gu') return godanBase + stems.te + 'だ';
        if (group === 'su') return godanBase + stems.te + 'た';
        if (['nu', 'bu', 'mu'].includes(group)) return godanBase + stems.te + 'だ';
        return godanBase + stems.te + 'た';
      }
      case 'nai': return godanBase + stems.nai + 'ない';
      case 'nakatta': return godanBase + stems.nai + 'なかった';
    }
  }

  return reading; // fallback
}

// Generate a question
function generateQuestion(forms: ConjugationForm[]): ConjugationQuestion {
  const verb = practiceVerbs[Math.floor(Math.random() * practiceVerbs.length)];
  const targetForm = forms[Math.floor(Math.random() * forms.length)];
  const correctAnswer = conjugateVerb(verb, targetForm);

  return { verb, targetForm, correctAnswer };
}

// Props
interface ConjugationDrillProps {
  forms?: ConjugationForm[];  // Which forms to practice
  questionCount?: number;     // Number of questions
  onComplete?: (results: { correct: number; total: number }) => void;
}

export function ConjugationDrill({
  forms = ['masu', 'te', 'nai'],
  questionCount = 10,
  onComplete,
}: ConjugationDrillProps) {
  const [currentQuestion, setCurrentQuestion] = useState<ConjugationQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { speak, isSpeaking } = useTTS();

  // Generate first question
  useEffect(() => {
    setCurrentQuestion(generateQuestion(forms));
    setQuestionNumber(1);
  }, [forms]);

  // Bind wanakana to input
  useEffect(() => {
    const input = inputRef.current;
    if (input) {
      wanakana.bind(input, { IMEMode: true });
      return () => {
        wanakana.unbind(input);
      };
    }
  }, [currentQuestion]);

  // Check answer
  const checkAnswer = useCallback(() => {
    if (!currentQuestion || showResult) return;

    const normalizedAnswer = userAnswer.trim();
    const correct = normalizedAnswer === currentQuestion.correctAnswer;

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setCorrectCount((prev) => prev + 1);
    }
  }, [currentQuestion, userAnswer, showResult]);

  // Next question
  const nextQuestion = useCallback(() => {
    if (questionNumber >= questionCount) {
      setIsComplete(true);
      onComplete?.({ correct: correctCount + (isCorrect ? 1 : 0), total: questionCount });
      return;
    }

    setCurrentQuestion(generateQuestion(forms));
    setQuestionNumber((prev) => prev + 1);
    setUserAnswer('');
    setShowResult(false);
    setIsCorrect(false);

    // Focus input
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [questionNumber, questionCount, correctCount, isCorrect, forms, onComplete]);

  // Restart
  const restart = useCallback(() => {
    setCurrentQuestion(generateQuestion(forms));
    setQuestionNumber(1);
    setCorrectCount(0);
    setIsComplete(false);
    setUserAnswer('');
    setShowResult(false);
    setIsCorrect(false);
  }, [forms]);

  // Handle key press
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (showResult) {
        nextQuestion();
      } else {
        checkAnswer();
      }
    }
  };

  // Speak the dictionary form
  const speakDictionary = () => {
    if (currentQuestion) {
      speak(currentQuestion.verb.reading);
    }
  };

  if (isComplete) {
    const percentage = Math.round((correctCount / questionCount) * 100);
    return (
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Drill Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary">{percentage}%</div>
            <p className="text-muted-foreground mt-2">
              {correctCount} out of {questionCount} correct
            </p>
          </div>

          <div className="space-y-2">
            {percentage >= 90 && (
              <Badge variant="default" className="w-full justify-center py-2">
                Excellent! Keep it up!
              </Badge>
            )}
            {percentage >= 70 && percentage < 90 && (
              <Badge variant="secondary" className="w-full justify-center py-2">
                Good job! Room for improvement.
              </Badge>
            )}
            {percentage < 70 && (
              <Badge variant="outline" className="w-full justify-center py-2">
                Keep practicing! You'll get there.
              </Badge>
            )}
          </div>

          <Button onClick={restart} className="w-full" size="lg">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Practice Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  const { verb, targetForm, correctAnswer } = currentQuestion;
  const formDisplay = formInfo[targetForm];

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Conjugation Drill</CardTitle>
          <Badge variant="outline">
            {questionNumber}/{questionCount}
          </Badge>
        </div>
        <Progress value={(questionNumber / questionCount) * 100} className="h-2" />
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Verb display */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl font-japanese">{verb.dictionary}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={speakDictionary}
              disabled={isSpeaking}
            >
              <Volume2 className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-lg text-muted-foreground">{verb.reading}</p>
          <p className="text-sm text-muted-foreground">{verb.meaning}</p>
          <Badge variant="secondary" className="mt-2">
            {verb.type === 'ichidan' && 'Ichidan (る-verb)'}
            {verb.type === 'godan' && 'Godan (う-verb)'}
            {verb.type === 'irregular' && 'Irregular'}
          </Badge>
        </div>

        {/* Target form */}
        <div className="bg-muted rounded-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">Conjugate to:</p>
          <p className="text-xl font-semibold">{formDisplay.name}</p>
          <p className="text-sm text-muted-foreground">{formDisplay.description}</p>
        </div>

        {/* Answer input */}
        <div className="space-y-2">
          <Input
            ref={inputRef}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your answer in hiragana..."
            className="text-center text-xl font-japanese"
            disabled={showResult}
            autoFocus
          />

          {!showResult ? (
            <Button onClick={checkAnswer} className="w-full" disabled={!userAnswer.trim()}>
              Check Answer
            </Button>
          ) : (
            <div className="space-y-2">
              {/* Result display */}
              <div
                className={cn(
                  'p-4 rounded-lg text-center',
                  isCorrect
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-red-100 dark:bg-red-900/30'
                )}
              >
                <div className="flex items-center justify-center gap-2">
                  {isCorrect ? (
                    <Check className="h-6 w-6 text-green-600" />
                  ) : (
                    <X className="h-6 w-6 text-red-600" />
                  )}
                  <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </span>
                </div>
                {!isCorrect && (
                  <div className="mt-2">
                    <p className="text-sm text-muted-foreground">Correct answer:</p>
                    <p className="text-xl font-japanese">{correctAnswer}</p>
                  </div>
                )}
              </div>

              <Button onClick={nextQuestion} className="w-full">
                {questionNumber >= questionCount ? 'See Results' : 'Next Question'}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Progress stats */}
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Correct: {correctCount}</span>
          <span>Remaining: {questionCount - questionNumber}</span>
        </div>
      </CardContent>
    </Card>
  );
}

// Form selector component
export function ConjugationFormSelector({
  selected,
  onChange,
}: {
  selected: ConjugationForm[];
  onChange: (forms: ConjugationForm[]) => void;
}) {
  const allForms: ConjugationForm[] = ['masu', 'masen', 'mashita', 'masendeshita', 'te', 'ta', 'nai', 'nakatta'];

  const toggleForm = (form: ConjugationForm) => {
    if (selected.includes(form)) {
      if (selected.length > 1) {
        onChange(selected.filter((f) => f !== form));
      }
    } else {
      onChange([...selected, form]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {allForms.map((form) => (
        <Badge
          key={form}
          variant={selected.includes(form) ? 'default' : 'outline'}
          className="cursor-pointer"
          onClick={() => toggleForm(form)}
        >
          {formInfo[form].name}
        </Badge>
      ))}
    </div>
  );
}
