'use client';

/**
 * Module Detail Page - Shows all lessons within a module
 */

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  CheckCircle,
  PlayCircle,
  FileText,
  MessageCircle,
  Puzzle,
  Activity,
  HelpCircle,
  Star,
  MapPin,
} from 'lucide-react';
import Link from 'next/link';
import { n5Modules } from '@/content/n5';
import { Module, Lesson } from '@/types/content';

// Map icon names to components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  text: FileText,
  'message-circle': MessageCircle,
  puzzle: Puzzle,
  activity: Activity,
  'help-circle': HelpCircle,
  star: Star,
  'map-pin': MapPin,
};

// Mock lesson data (in production would come from content store)
function getLessonsForModule(moduleId: string): Lesson[] {
  // Return mock lessons based on module
  const mockLessons: Record<string, Partial<Lesson>[]> = {
    'n5-kana': [
      { id: 'n5-hiragana-vowels', title: 'Hiragana: Vowels (あいうえお)', estimatedMinutes: 15, order: 1 },
      { id: 'n5-hiragana-k-row', title: 'Hiragana: K-row (かきくけこ)', estimatedMinutes: 15, order: 2 },
      { id: 'n5-hiragana-s-row', title: 'Hiragana: S-row (さしすせそ)', estimatedMinutes: 15, order: 3 },
      { id: 'n5-hiragana-t-row', title: 'Hiragana: T-row (たちつてと)', estimatedMinutes: 15, order: 4 },
      { id: 'n5-hiragana-n-row', title: 'Hiragana: N-row (なにぬねの)', estimatedMinutes: 15, order: 5 },
      { id: 'n5-hiragana-h-row', title: 'Hiragana: H-row (はひふへほ)', estimatedMinutes: 15, order: 6 },
      { id: 'n5-hiragana-m-row', title: 'Hiragana: M-row (まみむめも)', estimatedMinutes: 15, order: 7 },
      { id: 'n5-hiragana-y-row', title: 'Hiragana: Y-row (やゆよ)', estimatedMinutes: 10, order: 8 },
      { id: 'n5-hiragana-r-row', title: 'Hiragana: R-row (らりるれろ)', estimatedMinutes: 15, order: 9 },
      { id: 'n5-hiragana-w-row', title: 'Hiragana: W-row & ん (わをん)', estimatedMinutes: 10, order: 10 },
      { id: 'n5-hiragana-dakuten', title: 'Dakuten & Handakuten (゛゜)', estimatedMinutes: 20, order: 11 },
      { id: 'n5-hiragana-combos', title: 'Combination Hiragana (きゃ etc)', estimatedMinutes: 20, order: 12 },
      { id: 'n5-katakana-basics', title: 'Katakana Overview', estimatedMinutes: 25, order: 13 },
    ],
    'n5-basics': [
      { id: 'n5-survival-phrases', title: 'Survival Phrases', estimatedMinutes: 30, order: 1 },
      { id: 'n5-self-intro', title: 'Self Introduction', estimatedMinutes: 25, order: 2 },
      { id: 'n5-numbers-1-100', title: 'Numbers 1-100', estimatedMinutes: 30, order: 3 },
      { id: 'n5-time-expressions', title: 'Time Expressions', estimatedMinutes: 35, order: 4 },
    ],
    'n5-particles': [
      { id: 'n5-particle-wa', title: 'は (wa) - Topic Marker', estimatedMinutes: 25, order: 1 },
      { id: 'n5-particle-ga', title: 'が (ga) - Subject Marker', estimatedMinutes: 25, order: 2 },
      { id: 'n5-particle-wo', title: 'を (wo) - Object Marker', estimatedMinutes: 20, order: 3 },
      { id: 'n5-particle-ni', title: 'に (ni) - Direction/Location', estimatedMinutes: 30, order: 4 },
      { id: 'n5-particle-de', title: 'で (de) - Means/Location', estimatedMinutes: 25, order: 5 },
      { id: 'n5-particle-comparison', title: 'は vs が - The Great Debate', estimatedMinutes: 25, order: 6 },
    ],
    'n5-verbs': [
      { id: 'n5-desu-intro', title: 'です (desu) - The Copula', estimatedMinutes: 20, order: 1 },
      { id: 'n5-masu-form', title: 'ます Form - Polite Present', estimatedMinutes: 30, order: 2 },
      { id: 'n5-masen-form', title: 'ません Form - Polite Negative', estimatedMinutes: 25, order: 3 },
      { id: 'n5-mashita-form', title: 'ました Form - Polite Past', estimatedMinutes: 25, order: 4 },
      { id: 'n5-verb-groups', title: 'Verb Groups (Ichidan vs Godan)', estimatedMinutes: 35, order: 5 },
      { id: 'n5-movement-verbs', title: 'Movement Verbs (いく・くる)', estimatedMinutes: 30, order: 6 },
    ],
    'n5-questions': [
      { id: 'n5-ka-particle', title: 'か (ka) - Question Particle', estimatedMinutes: 20, order: 1 },
      { id: 'n5-question-words', title: 'Question Words (何・誰・どこ)', estimatedMinutes: 35, order: 2 },
      { id: 'n5-yes-no', title: 'Yes/No Responses', estimatedMinutes: 25, order: 3 },
    ],
    'n5-adjectives': [
      { id: 'n5-i-adjectives', title: 'い-Adjectives (big, small, etc)', estimatedMinutes: 30, order: 1 },
      { id: 'n5-na-adjectives', title: 'な-Adjectives (quiet, beautiful)', estimatedMinutes: 30, order: 2 },
      { id: 'n5-adj-negation', title: 'Adjective Negation', estimatedMinutes: 25, order: 3 },
      { id: 'n5-adj-past', title: 'Adjective Past Tense', estimatedMinutes: 25, order: 4 },
    ],
    'n5-locations': [
      { id: 'n5-location-words', title: 'Location Words (上・下・中)', estimatedMinutes: 30, order: 1 },
      { id: 'n5-aru-iru', title: 'ある vs いる - Existence', estimatedMinutes: 30, order: 2 },
      { id: 'n5-directions', title: 'Giving Directions', estimatedMinutes: 30, order: 3 },
    ],
  };

  const lessons = mockLessons[moduleId] || [];
  return lessons.map((l) => ({
    ...l,
    level: 'N5',
    category: 'vocabulary' as const,  // Use valid ContentCategory
    moduleId,
    description: '',
    prerequisites: [],
    sections: [],
    vocabulary: [],
    grammarPoints: [],
    practice: [],
    tags: [],
  } as Lesson));
}

export default function ModuleDetailPage() {
  const router = useRouter();
  const params = useParams();
  const moduleId = params.moduleId as string;

  const { user, isLoading: authLoading } = useAuthStore();
  const { currentLevel } = useAppStore();

  // Find the module
  const module = n5Modules.find((m) => m.id === moduleId);
  const lessons = getLessonsForModule(moduleId);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  if (!module) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto text-center">
          <Card className="p-12">
            <div className="text-6xl mb-4">🤔</div>
            <h2 className="text-2xl font-semibold mb-2">Module Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The module "{moduleId}" doesn't exist or isn't available yet.
            </p>
            <Button asChild>
              <Link href="/learn">Back to Learn</Link>
            </Button>
          </Card>
        </div>
      </AppShell>
    );
  }

  const IconComponent = iconMap[module.icon] || BookOpen;

  // Simulate progress for demo
  const getProgress = (index: number): { progress: number; isComplete: boolean; isLocked: boolean } => {
    if (index === 0) return { progress: 100, isComplete: true, isLocked: false };
    if (index === 1) return { progress: 60, isComplete: false, isLocked: false };
    if (index === 2) return { progress: 0, isComplete: false, isLocked: false };
    return { progress: 0, isComplete: false, isLocked: index > 3 };
  };

  const totalProgress = Math.round(
    lessons.reduce((acc, _, i) => acc + getProgress(i).progress, 0) / lessons.length
  );

  return (
    <AppShell>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Breadcrumb and back button */}
        <div className="flex items-center gap-2 text-sm">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/learn" className="gap-1">
              <ChevronLeft className="h-4 w-4" />
              Back to Learn
            </Link>
          </Button>
          <span className="text-muted-foreground">/ {module.level}</span>
        </div>

        {/* Module header */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg bg-${module.color}-100 dark:bg-${module.color}-900`}>
                <IconComponent className={`h-8 w-8 text-${module.color}-600`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline">{module.level}</Badge>
                  <Badge variant="secondary">Module {module.order}</Badge>
                </div>
                <CardTitle className="text-2xl">{module.title}</CardTitle>
                <CardDescription className="mt-1">{module.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {lessons.length} lessons
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                ~{module.estimatedMinutes} minutes
              </span>
              <span className="flex items-center gap-1">
                {totalProgress}% complete
              </span>
            </div>
            <Progress value={totalProgress} className="mt-3 h-2" />
          </CardContent>
        </Card>

        {/* Lessons list */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Lessons</h2>
          {lessons.map((lesson, index) => {
            const { progress, isComplete, isLocked } = getProgress(index);

            return (
              <Card
                key={lesson.id}
                className={`transition-all ${
                  isLocked ? 'opacity-60' : 'hover:shadow-md'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Lesson number/status indicator */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        isComplete
                          ? 'bg-green-100 text-green-600 dark:bg-green-900'
                          : isLocked
                          ? 'bg-muted text-muted-foreground'
                          : progress > 0
                          ? 'bg-blue-100 text-blue-600 dark:bg-blue-900'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {isComplete ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : isLocked ? (
                        <Lock className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>

                    {/* Lesson info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{lesson.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {lesson.estimatedMinutes} min
                        </span>
                        {progress > 0 && !isComplete && (
                          <span className="text-blue-500">{progress}% done</span>
                        )}
                      </div>
                    </div>

                    {/* Action button */}
                    {!isLocked && (
                      <Button
                        variant={progress > 0 && !isComplete ? 'default' : 'outline'}
                        size="sm"
                        asChild
                      >
                        <Link href={`/learn/${moduleId}/${lesson.id}`}>
                          {isComplete ? (
                            <>Review</>
                          ) : progress > 0 ? (
                            <>
                              <PlayCircle className="h-4 w-4 mr-1" />
                              Continue
                            </>
                          ) : (
                            <>Start</>
                          )}
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    )}
                  </div>

                  {/* Progress bar for in-progress lessons */}
                  {progress > 0 && !isComplete && (
                    <Progress value={progress} className="mt-3 h-1" />
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Continue learning CTA */}
        {lessons.length > 0 && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Ready to continue?</h3>
                  <p className="text-sm text-muted-foreground">
                    Pick up where you left off in this module
                  </p>
                </div>
                <Button asChild>
                  <Link href={`/learn/${moduleId}/${lessons[1]?.id || lessons[0]?.id}`}>
                    Continue Learning
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
