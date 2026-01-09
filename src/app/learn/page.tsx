'use client';

/**
 * Learn Page - Module and lesson browser
 */

import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/stores/app-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BookOpen,
  ChevronRight,
  Clock,
  GraduationCap,
  Lock,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';
import { n5Modules, n5Curriculum } from '@/content/n5';

export default function LearnPage() {
  const router = useRouter();
  const { currentLevel, setCurrentLevel } = useAppStore();

  const levelColors = {
    N5: 'bg-green-500',
    N4: 'bg-blue-500',
    N3: 'bg-yellow-500',
    N2: 'bg-orange-500',
    N1: 'bg-red-500',
  };

  // For now, only N5 has content; others show "coming soon"
  const getModules = () => {
    if (currentLevel === 'N5') return n5Modules;
    return [];
  };

  const modules = getModules();

  return (
    <AppShell>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BookOpen className="h-8 w-8" />
              Learn
            </h1>
            <p className="text-muted-foreground">
              Study lessons and master Japanese
            </p>
          </div>
        </div>

        {/* Level tabs */}
        <Tabs
          value={currentLevel}
          onValueChange={(value) => setCurrentLevel(value as any)}
        >
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="N5" className="gap-1">
              <span className={`w-2 h-2 rounded-full ${levelColors.N5}`} />
              N5
            </TabsTrigger>
            <TabsTrigger value="N4" className="gap-1">
              <span className={`w-2 h-2 rounded-full ${levelColors.N4}`} />
              N4
            </TabsTrigger>
            <TabsTrigger value="N3" className="gap-1">
              <span className={`w-2 h-2 rounded-full ${levelColors.N3}`} />
              N3
            </TabsTrigger>
            <TabsTrigger value="N2" className="gap-1">
              <span className={`w-2 h-2 rounded-full ${levelColors.N2}`} />
              N2
            </TabsTrigger>
            <TabsTrigger value="N1" className="gap-1">
              <span className={`w-2 h-2 rounded-full ${levelColors.N1}`} />
              N1
            </TabsTrigger>
          </TabsList>

          <TabsContent value={currentLevel} className="mt-6 space-y-6">
            {/* Level overview card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  JLPT {currentLevel}
                  {currentLevel !== 'N5' && (
                    <Badge variant="secondary">Coming Soon</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  {currentLevel === 'N5' && n5Curriculum.description}
                  {currentLevel === 'N4' && 'Elementary level: daily conversations, ~1,500 vocabulary, ~300 kanji'}
                  {currentLevel === 'N3' && 'Intermediate level: everyday situations, ~3,750 vocabulary, ~650 kanji'}
                  {currentLevel === 'N2' && 'Upper Intermediate: news, business, ~6,000 vocabulary, ~1,000 kanji'}
                  {currentLevel === 'N1' && 'Advanced: near-native proficiency, ~10,000 vocabulary, ~2,000 kanji'}
                </CardDescription>
              </CardHeader>
              {currentLevel === 'N5' && (
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold">{n5Curriculum.vocabularyCount}</p>
                      <p className="text-sm text-muted-foreground">Vocabulary</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{n5Curriculum.kanjiCount}</p>
                      <p className="text-sm text-muted-foreground">Kanji</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{n5Curriculum.grammarCount}</p>
                      <p className="text-sm text-muted-foreground">Grammar Points</p>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Modules grid */}
            {modules.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => {
                  // Simulate progress for demo
                  const progress = index === 0 ? 50 : index === 1 ? 25 : 0;
                  const isLocked = index > 2;
                  const isComplete = false;

                  return (
                    <Card
                      key={module.id}
                      className={`transition-all ${isLocked ? 'opacity-60' : 'hover:shadow-md cursor-pointer'}`}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full bg-${module.color}-500`} />
                            <CardTitle className="text-lg">{module.title}</CardTitle>
                          </div>
                          {isLocked && <Lock className="h-4 w-4 text-muted-foreground" />}
                          {isComplete && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </div>
                        <CardDescription>{module.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4" />
                              {module.lessonIds.length} lessons
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              ~{module.estimatedMinutes} min
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {progress}% complete
                            </span>
                            {!isLocked && (
                              <Button size="sm" variant="ghost" asChild>
                                <Link href={`/learn/${module.id}`}>
                                  {progress > 0 ? 'Continue' : 'Start'}
                                  <ChevronRight className="h-4 w-4 ml-1" />
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">
                  {currentLevel} content is being developed. Start with N5 to build your foundation!
                </p>
                <Button className="mt-4" onClick={() => setCurrentLevel('N5')}>
                  Go to N5
                </Button>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
