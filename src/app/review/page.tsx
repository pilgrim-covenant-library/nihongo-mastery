'use client';

/**
 * Review Page - SRS spaced repetition review session
 *
 * This is where users review due cards using the FSRS algorithm.
 * Cards show front (prompt) first, then reveal answer for rating.
 */

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useReviewStore } from '@/lib/stores/review-store';
import { useShowRomaji, useShowFurigana } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChunkDisplay } from '@/components/common/ChunkDisplay';
import { useTTS } from '@/lib/tts';
import { Rating, SRSCard, ReviewSession } from '@/types/srs';
import { JapaneseChunk } from '@/types/content';
import {
  RotateCcw,
  Volume2,
  ChevronRight,
  X,
  Check,
  CheckCheck,
  Clock,
  AlertCircle,
  Trophy,
  Target,
  Flame,
  SkipForward,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Rating button configs with accessibility descriptions
const ratingButtons = [
  { rating: 1 as Rating, label: 'Again', shortcut: '1', color: 'bg-red-500 hover:bg-red-600', icon: X, ariaLabel: 'Again - I forgot this completely, show it again soon' },
  { rating: 2 as Rating, label: 'Hard', shortcut: '2', color: 'bg-orange-500 hover:bg-orange-600', icon: AlertCircle, ariaLabel: 'Hard - I struggled to remember, show it again relatively soon' },
  { rating: 3 as Rating, label: 'Good', shortcut: '3', color: 'bg-green-500 hover:bg-green-600', icon: Check, ariaLabel: 'Good - I remembered with some effort, standard interval' },
  { rating: 4 as Rating, label: 'Easy', shortcut: '4', color: 'bg-blue-500 hover:bg-blue-600', icon: CheckCheck, ariaLabel: 'Easy - I remembered instantly, extend the interval' },
];

// Mock content lookup - in production this would fetch from content store
function getCardContent(card: SRSCard): { front: JapaneseChunk[]; back: string; audio?: string } {
  // This would be replaced with actual content lookup
  // For demo, we'll create sample content based on contentType
  const mockContent: Record<string, { front: JapaneseChunk[]; back: string }> = {
    'vocab-taberu': {
      front: [
        { jp: '食べる', romaji: 'taberu', furigana: 'たべる', gloss: 'to eat', pos: 'verb' },
      ],
      back: 'to eat (Ichidan verb)',
    },
    'vocab-nomu': {
      front: [
        { jp: '飲む', romaji: 'nomu', furigana: 'のむ', gloss: 'to drink', pos: 'verb' },
      ],
      back: 'to drink (Godan verb)',
    },
    'vocab-iku': {
      front: [
        { jp: '行く', romaji: 'iku', furigana: 'いく', gloss: 'to go', pos: 'verb' },
      ],
      back: 'to go (irregular Godan)',
    },
    'particle-wa': {
      front: [
        { jp: '私', romaji: 'watashi', furigana: 'わたし', gloss: 'I', pos: 'noun' },
        { jp: 'は', romaji: 'wa', gloss: 'TOP', pos: 'particle' },
        { jp: '学生', romaji: 'gakusei', furigana: 'がくせい', gloss: 'student', pos: 'noun' },
        { jp: 'です', romaji: 'desu', gloss: 'am/is', pos: 'aux' },
      ],
      back: 'は (wa) - Topic marker. Similar to Greek nominative for topic.',
    },
    'particle-ga': {
      front: [
        { jp: '猫', romaji: 'neko', furigana: 'ねこ', gloss: 'cat', pos: 'noun' },
        { jp: 'が', romaji: 'ga', gloss: 'NOM', pos: 'particle' },
        { jp: 'いる', romaji: 'iru', gloss: 'exists', pos: 'verb' },
      ],
      back: 'が (ga) - Subject marker. Marks the grammatical subject/focus.',
    },
    'kana-a': {
      front: [{ jp: 'あ', romaji: 'a', pos: 'other' }],
      back: 'a - First hiragana, sounds like "ah"',
    },
  };

  return mockContent[card.contentId] || {
    front: [{ jp: '？', romaji: '?', pos: 'other' as const }],
    back: 'Unknown content',
  };
}

// Session complete component
function SessionComplete({ session, onClose }: { session: ReviewSession; onClose: () => void }) {
  const duration = session.endedAt
    ? Math.round((session.endedAt.getTime() - session.startedAt.getTime()) / 1000 / 60)
    : 0;
  const accuracy = session.reviewed > 0 ? Math.round((session.correct / session.reviewed) * 100) : 0;

  return (
    <Card className="max-w-md mx-auto text-center">
      <CardHeader>
        <div className="text-6xl mb-4">
          {accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}
        </div>
        <CardTitle className="text-2xl">Session Complete!</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">{session.reviewed}</div>
            <div className="text-sm text-muted-foreground">Cards Reviewed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500">{accuracy}%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-500">{duration}m</div>
            <div className="text-sm text-muted-foreground">Duration</div>
          </div>
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Correct</span>
            <span className="font-medium text-green-500">{session.correct}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Needs Practice</span>
            <span className="font-medium text-orange-500">{session.reviewed - session.correct}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Back to Dashboard
          </Button>
          <Button className="flex-1" onClick={() => window.location.reload()}>
            Review More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// No cards available component
function NoCardsAvailable({ type }: { type: string }) {
  const router = useRouter();

  return (
    <Card className="max-w-md mx-auto text-center">
      <CardHeader>
        <div className="text-6xl mb-4">✨</div>
        <CardTitle className="text-2xl">All Caught Up!</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          {type === 'due'
            ? "You have no cards due for review. Great job staying on top of your reviews!"
            : type === 'leech'
            ? "No difficult cards need extra attention right now."
            : "No new cards available. Complete more lessons to unlock new vocabulary."}
        </p>
        <div className="flex gap-2 justify-center">
          <Button variant="outline" onClick={() => router.push('/dashboard')}>
            Dashboard
          </Button>
          <Button onClick={() => router.push('/learn')}>
            Learn New Content
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ReviewPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reviewType = (searchParams.get('type') as ReviewSession['type']) || 'due';

  const { user, isLoading: authLoading } = useAuthStore();
  const {
    session,
    currentCard,
    showAnswer,
    isLoading,
    isSyncing,
    error,
    dueSummary,
    loadCards,
    startReviewSession,
    revealAnswer,
    rateCard,
    skipCard,
    endSession,
    clearError,
  } = useReviewStore();
  const showRomaji = useShowRomaji();
  const showFurigana = useShowFurigana();
  const { speak, isSpeaking } = useTTS();

  const [sessionEnded, setSessionEnded] = useState<ReviewSession | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  // Load cards on mount
  useEffect(() => {
    if (user?.uid) {
      loadCards(user.uid);
    }
  }, [user?.uid, loadCards]);

  // Start session when cards are loaded
  useEffect(() => {
    if (user?.uid && !isLoading && !hasStarted && !session) {
      const cardCount =
        reviewType === 'due'
          ? dueSummary.dueCards
          : reviewType === 'leech'
          ? dueSummary.leechCards
          : dueSummary.newCards;

      if (cardCount > 0) {
        startReviewSession(user.uid, reviewType);
        setHasStarted(true);
      } else {
        setHasStarted(true); // Mark as started to show "no cards" message
      }
    }
  }, [user?.uid, isLoading, hasStarted, session, dueSummary, reviewType, startReviewSession]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!showAnswer) {
        // Space or Enter to reveal answer
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          revealAnswer();
        }
      } else {
        // Number keys for ratings
        if (e.key >= '1' && e.key <= '4' && user?.uid) {
          e.preventDefault();
          handleRate(parseInt(e.key) as Rating);
        }
      }

      // S to skip
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        skipCard();
      }

      // Escape to end session
      if (e.code === 'Escape') {
        e.preventDefault();
        handleEndSession();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showAnswer, user?.uid, revealAnswer, skipCard]);

  const handleRate = useCallback(
    async (rating: Rating) => {
      if (user?.uid && currentCard) {
        await rateCard(user.uid, rating);
      }
    },
    [user?.uid, currentCard, rateCard]
  );

  const handleEndSession = useCallback(() => {
    const completedSession = endSession();
    if (completedSession) {
      setSessionEnded(completedSession);
    } else {
      router.push('/dashboard');
    }
  }, [endSession, router]);

  const handleSpeak = useCallback(() => {
    if (currentCard) {
      const content = getCardContent(currentCard);
      const text = content.front.map((c) => c.jp).join('');
      speak(text);
    }
  }, [currentCard, speak]);

  // Loading state
  if (authLoading || isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <RotateCcw className="h-8 w-8 animate-spin" />
            <p className="text-muted-foreground">Loading review session...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  // Session ended - show results
  if (sessionEnded) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto">
          <SessionComplete
            session={sessionEnded}
            onClose={() => router.push('/dashboard')}
          />
        </div>
      </AppShell>
    );
  }

  // No cards available
  if (hasStarted && !session && !currentCard) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto">
          <NoCardsAvailable type={reviewType} />
        </div>
      </AppShell>
    );
  }

  // No current card but session exists (session complete)
  if (session && !currentCard) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto">
          <SessionComplete
            session={{ ...session, endedAt: new Date() }}
            onClose={() => router.push('/dashboard')}
          />
        </div>
      </AppShell>
    );
  }

  // Main review UI
  const content = currentCard ? getCardContent(currentCard) : null;
  const progress = session ? (session.currentIndex / session.cards.length) * 100 : 0;

  return (
    <AppShell>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Header with progress */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleEndSession}>
              <X className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold">
                {reviewType === 'due' && 'Review Session'}
                {reviewType === 'new' && 'Learning New Cards'}
                {reviewType === 'leech' && 'Difficult Cards Practice'}
              </h1>
              <p className="text-sm text-muted-foreground">
                {session?.currentIndex || 0} of {session?.cards.length || 0} cards
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="gap-1">
              <Check className="h-3 w-3" />
              {session?.correct || 0} correct
            </Badge>
            <Button variant="ghost" size="sm" onClick={handleEndSession}>
              End Session
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        <Progress value={progress} className="h-2" />

        {/* Error display */}
        {error && (
          <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950/50 rounded-lg flex items-center justify-between">
            <span>{error}</span>
            <button className="underline" onClick={clearError}>
              Dismiss
            </button>
          </div>
        )}

        {/* Review card */}
        {currentCard && content && (
          <Card className="overflow-hidden">
            {/* Card type badge */}
            <div className="px-6 pt-4 flex items-center justify-between">
              <Badge variant="outline">
                {currentCard.contentType} · {currentCard.cardType}
              </Badge>
              {currentCard.isLeech && (
                <Badge variant="destructive" className="gap-1">
                  <AlertCircle className="h-3 w-3" />
                  Leech
                </Badge>
              )}
            </div>

            {/* Front of card (always shown) */}
            <CardContent className="pt-6 pb-8">
              <div className="text-center space-y-6">
                {/* Japanese content */}
                <div className="min-h-[120px] flex items-center justify-center">
                  <ChunkDisplay
                    chunks={content.front}
                    size="xl"
                    showRomaji={showRomaji}
                    showFurigana={showFurigana}
                  />
                </div>

                {/* Audio button */}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSpeak}
                  disabled={isSpeaking}
                  className="gap-2"
                >
                  <Volume2 className={cn('h-5 w-5', isSpeaking && 'animate-pulse')} />
                  {isSpeaking ? 'Playing...' : 'Listen'}
                </Button>
              </div>
            </CardContent>

            {/* Answer section */}
            {!showAnswer ? (
              <div className="border-t bg-muted/30 p-6">
                <Button
                  className="w-full h-14 text-lg"
                  onClick={revealAnswer}
                >
                  Show Answer
                  <span className="ml-2 text-sm opacity-70">(Space)</span>
                </Button>
              </div>
            ) : (
              <div className="border-t bg-muted/30 p-6 space-y-6 animate-flip-in">
                {/* Answer content */}
                <div className="text-center">
                  <p className="text-lg">{content.back}</p>
                </div>

                {/* Rating buttons */}
                <div className="space-y-3">
                  <p className="text-sm text-center text-muted-foreground">
                    How well did you remember this?
                  </p>
                  <div className="grid grid-cols-4 gap-2" role="group" aria-label="Rate your recall">
                    {ratingButtons.map(({ rating, label, shortcut, color, icon: Icon, ariaLabel }) => (
                      <Button
                        key={rating}
                        className={cn('h-14 flex-col gap-1', color, 'text-white')}
                        onClick={() => handleRate(rating)}
                        disabled={isSyncing}
                        aria-label={ariaLabel}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="text-xs">
                          {label} ({shortcut})
                        </span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Skip button */}
                <div className="flex justify-center">
                  <Button variant="ghost" size="sm" onClick={skipCard} className="gap-1">
                    <SkipForward className="h-4 w-4" />
                    Skip for now (S)
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Keyboard shortcuts hint */}
        <div className="text-center text-sm text-muted-foreground">
          <span className="opacity-70">Keyboard: </span>
          Space to reveal · 1-4 to rate · S to skip · Esc to end
        </div>
      </div>
    </AppShell>
  );
}

// Loading fallback
function ReviewLoading() {
  return (
    <AppShell>
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <RotateCcw className="h-8 w-8 animate-spin" />
          <p className="text-muted-foreground">Loading review session...</p>
        </div>
      </div>
    </AppShell>
  );
}

// Wrap with Suspense for useSearchParams
export default function ReviewPage() {
  return (
    <Suspense fallback={<ReviewLoading />}>
      <ReviewPageContent />
    </Suspense>
  );
}
