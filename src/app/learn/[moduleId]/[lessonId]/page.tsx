'use client';

/**
 * Lesson Detail Page - Displays lesson content with sections, examples, and practice
 *
 * This is the core learning interface where users study Japanese content.
 * Key features:
 * - Section-by-section progression
 * - ChunkDisplay for all Japanese with romaji
 * - Greek Lens panel for grammar insights
 * - Audio playback via TTS
 */

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore, useShowGreekLens } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChunkDisplay } from '@/components/common/ChunkDisplay';
import { SentenceCard } from '@/components/common/SentenceCard';
import { GreekLensPanel } from '@/components/common/GreekLensPanel';
import { DisplayToggles } from '@/components/common/DisplayToggles';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle,
  Volume2,
  Lightbulb,
  FileText,
  GraduationCap,
  Languages,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { n5Modules } from '@/content/n5';
import { survivalPhrasesLesson } from '@/content/n5/phrases';
import { kanaLessons } from '@/content/kana';
import { Lesson, LessonSection, JapaneseSentence, GrammarPoint } from '@/types/content';

// Get lesson by ID (in production, would come from content store)
function getLessonById(lessonId: string): Lesson | null {
  // Check kana lessons first
  if (lessonId in kanaLessons) {
    return kanaLessons[lessonId as keyof typeof kanaLessons];
  }

  // Survival phrases lesson
  if (lessonId === 'n5-survival-phrases') {
    return survivalPhrasesLesson;
  }

  // Return a mock lesson for other IDs
  return {
    id: lessonId,
    title: lessonId.replace('n5-', '').replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    description: 'This lesson content is coming soon.',
    level: 'N5',
    category: 'kana' as any,
    moduleId: 'n5-basics',
    order: 1,
    prerequisites: [],
    estimatedMinutes: 30,
    sections: [
      {
        id: 'coming-soon',
        type: 'explanation',
        title: 'Coming Soon',
        content: 'This lesson content is being developed. Check back soon!',
      },
    ],
    vocabulary: [],
    grammarPoints: [],
    practice: [],
    tags: [],
  };
}

// Section type icons
const sectionIcons: Record<LessonSection['type'], React.ComponentType<{ className?: string }>> = {
  explanation: FileText,
  examples: BookOpen,
  practice: GraduationCap,
  summary: CheckCircle,
  'greek-lens': Languages,
  'cultural-note': Lightbulb,
};

export default function LessonDetailPage() {
  const router = useRouter();
  const params = useParams();
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  const { user, isLoading: authLoading } = useAuthStore();
  const showGreekLens = useShowGreekLens();

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());

  // Get lesson data
  const lesson = getLessonById(lessonId);
  const module = n5Modules.find((m) => m.id === moduleId);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'n') {
        e.preventDefault();
        goToNextSection();
      } else if (e.key === 'ArrowLeft' || e.key === 'p') {
        e.preventDefault();
        goToPrevSection();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSectionIndex, lesson]);

  const goToNextSection = useCallback(() => {
    if (!lesson) return;

    // Mark current section as complete
    const currentSection = lesson.sections[currentSectionIndex];
    if (currentSection) {
      setCompletedSections((prev) => new Set([...prev, currentSection.id]));
    }

    if (currentSectionIndex < lesson.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    }
  }, [currentSectionIndex, lesson]);

  const goToPrevSection = useCallback(() => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  }, [currentSectionIndex]);

  if (authLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  if (!lesson) {
    return (
      <AppShell>
        <div className="p-6 max-w-4xl mx-auto text-center">
          <Card className="p-12">
            <div className="text-6xl mb-4">🤔</div>
            <h2 className="text-2xl font-semibold mb-2">Lesson Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The lesson "{lessonId}" doesn't exist or isn't available yet.
            </p>
            <Button asChild>
              <Link href={`/learn/${moduleId}`}>Back to Module</Link>
            </Button>
          </Card>
        </div>
      </AppShell>
    );
  }

  const currentSection = lesson.sections[currentSectionIndex];
  const progress = ((currentSectionIndex + 1) / lesson.sections.length) * 100;
  const isLastSection = currentSectionIndex === lesson.sections.length - 1;
  const SectionIcon = currentSection ? sectionIcons[currentSection.type] : FileText;

  return (
    <AppShell>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Header with breadcrumb */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/learn/${moduleId}`} className="gap-1">
                <ChevronLeft className="h-4 w-4" />
                {module?.title || 'Module'}
              </Link>
            </Button>
          </div>
          <DisplayToggles />
        </div>

        {/* Lesson header */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline">{lesson.level}</Badge>
              <Badge variant="secondary">{lesson.category}</Badge>
            </div>
            <CardTitle>{lesson.title}</CardTitle>
            <CardDescription>{lesson.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {lesson.estimatedMinutes} min
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {lesson.sections.length} sections
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                {completedSections.size} completed
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Section navigation tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {lesson.sections.map((section, index) => {
            const Icon = sectionIcons[section.type];
            const isComplete = completedSections.has(section.id);
            const isCurrent = index === currentSectionIndex;

            return (
              <Button
                key={section.id}
                variant={isCurrent ? 'default' : 'outline'}
                size="sm"
                className={cn(
                  'flex-shrink-0 gap-1',
                  isComplete && !isCurrent && 'border-green-500 text-green-600'
                )}
                onClick={() => setCurrentSectionIndex(index)}
              >
                {isComplete ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <Icon className="h-3 w-3" />
                )}
                <span className="hidden sm:inline">{section.title}</span>
                <span className="sm:hidden">{index + 1}</span>
              </Button>
            );
          })}
        </div>

        {/* Current section content */}
        {currentSection && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <SectionIcon className="h-5 w-5" />
                <CardTitle className="text-xl">{currentSection.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Explanation content (rendered as markdown-like text) */}
              {currentSection.type === 'explanation' && (
                <div className="prose dark:prose-invert max-w-none">
                  {currentSection.content.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-base leading-relaxed">
                      {paragraph.startsWith('**') ? (
                        <strong>{paragraph.replace(/\*\*/g, '')}</strong>
                      ) : paragraph.startsWith('- ') ? (
                        <span className="block pl-4">• {paragraph.slice(2)}</span>
                      ) : paragraph.startsWith('`') ? (
                        <code className="bg-muted px-2 py-1 rounded">
                          {paragraph.replace(/`/g, '')}
                        </code>
                      ) : (
                        paragraph
                      )}
                    </p>
                  ))}
                </div>
              )}

              {/* Examples section */}
              {currentSection.type === 'examples' && currentSection.examples && (
                <div className="space-y-4">
                  {currentSection.content && (
                    <p className="text-muted-foreground">{currentSection.content}</p>
                  )}
                  <div className="space-y-3">
                    {currentSection.examples.map((sentence) => (
                      <SentenceCard
                        key={sentence.id}
                        sentence={sentence}
                        showNotes
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Greek lens section */}
              {currentSection.type === 'greek-lens' && currentSection.greekLens && (
                <GreekLensPanel mapping={currentSection.greekLens} defaultCollapsed={false} />
              )}

              {/* Summary section */}
              {currentSection.type === 'summary' && (
                <div className="space-y-4">
                  <div className="prose dark:prose-invert max-w-none">
                    {currentSection.content.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Key Takeaways</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Practice these patterns in context</li>
                      <li>Review with the SRS cards created from this lesson</li>
                      <li>Use the audio to improve pronunciation</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Cultural note section */}
              {currentSection.type === 'cultural-note' && (
                <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">
                        Cultural Note
                      </h4>
                      <p className="text-amber-900 dark:text-amber-100">
                        {currentSection.content}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Practice section */}
              {currentSection.type === 'practice' && (
                <div className="space-y-4">
                  <p className="text-muted-foreground">{currentSection.content}</p>
                  <Button asChild>
                    <Link href={`/practice?lesson=${lessonId}`}>
                      Start Practice
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              )}

              {/* Default content display */}
              {!['explanation', 'examples', 'greek-lens', 'summary', 'cultural-note', 'practice'].includes(
                currentSection.type
              ) && (
                <p className="text-muted-foreground">{currentSection.content}</p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Greek Lens panel (if enabled and relevant grammar) */}
        {showGreekLens && lesson.grammarPoints.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Languages className="h-5 w-5" />
                Greek Lens
              </CardTitle>
              <CardDescription>
                See how this grammar relates to Koine Greek concepts
              </CardDescription>
            </CardHeader>
            <CardContent>
              {lesson.grammarPoints.map(
                (gp) =>
                  gp.greekLens && (
                    <GreekLensPanel key={gp.id} mapping={gp.greekLens} />
                  )
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={goToPrevSection}
            disabled={currentSectionIndex === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="text-sm text-muted-foreground">
            Section {currentSectionIndex + 1} of {lesson.sections.length}
          </div>

          {isLastSection ? (
            <Button asChild>
              <Link href={`/learn/${moduleId}`}>
                Complete Lesson
                <CheckCircle className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          ) : (
            <Button onClick={goToNextSection}>
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>

        {/* Keyboard hints */}
        <div className="text-center text-sm text-muted-foreground">
          <span className="opacity-70">Keyboard: </span>
          ← / P for previous · → / N for next
        </div>
      </div>
    </AppShell>
  );
}
