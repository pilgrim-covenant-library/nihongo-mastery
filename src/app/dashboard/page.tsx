'use client';

/**
 * Dashboard - Main hub showing progress, due reviews, and next actions
 */

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore } from '@/lib/stores/app-store';
import { useReviewStore } from '@/lib/stores/review-store';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LevelBadge } from '@/components/common/LevelBadge';
import { StudyHeatmap, generateMockStudyData } from '@/components/dashboard/StudyHeatmap';
import { DailyQuests } from '@/components/dashboard/DailyQuests';
import { WeakAreas } from '@/components/dashboard/WeakAreas';
import { generateDailyQuests } from '@/lib/quests';
import { createInitialStats } from '@/lib/xp';
import {
  BookOpen,
  RotateCcw,
  Target,
  Clock,
  ArrowRight,
  AlertCircle,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import { n5Modules } from '@/content/n5';

export default function DashboardPage() {
  const router = useRouter();
  const { user, profile, isLoading } = useAuthStore();
  const { currentLevel } = useAppStore();
  const { dueSummary, loadCards, allCards } = useReviewStore();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/');
    }
  }, [user, isLoading, router]);

  // Redirect to onboarding if not completed
  useEffect(() => {
    if (profile && !profile.onboardingCompleted) {
      router.push('/onboarding');
    }
  }, [profile, router]);

  // Generate mock gamification data (in production this would come from user stats)
  const userStats = useMemo(() => {
    const stats = createInitialStats();
    // Add demo values
    return {
      ...stats,
      xp: 1850,
      level: 7,
      streak: profile?.currentStreak || 5,
      longestStreak: profile?.longestStreak || 12,
      wordsLearned: 127,
      kanjiLearned: 24,
      lessonsCompleted: 8,
      totalReviews: 342,
      correctReviews: 289,
      totalStudyMinutes: profile?.totalStudyMinutes || 420,
    };
  }, [profile]);

  const dailyQuests = useMemo(() => {
    return generateDailyQuests(userStats);
  }, [userStats]);

  const studyData = useMemo(() => {
    return generateMockStudyData(12);
  }, []);

  if (isLoading || !user || !profile) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse">Loading...</div>
        </div>
      </AppShell>
    );
  }

  // Calculate what to show as "next action"
  const getNextAction = () => {
    if (dueSummary.dueCards > 0) {
      return {
        type: 'review',
        title: 'Review Due Cards',
        description: `You have ${dueSummary.dueCards} cards due for review`,
        href: '/review',
        icon: RotateCcw,
        priority: 'high',
      };
    }
    if (dueSummary.leechCards > 0) {
      return {
        type: 'leech',
        title: 'Practice Difficult Items',
        description: `${dueSummary.leechCards} items need extra attention`,
        href: '/review?type=leech',
        icon: AlertCircle,
        priority: 'medium',
      };
    }
    return {
      type: 'learn',
      title: 'Continue Learning',
      description: 'Start your next lesson',
      href: '/learn',
      icon: BookOpen,
      priority: 'normal',
    };
  };

  const nextAction = getNextAction();

  return (
    <AppShell>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Welcome header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back, {profile.displayName}!
            </h1>
            <p className="text-muted-foreground">
              Currently studying: JLPT {currentLevel}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <LevelBadge
              level={userStats.level}
              xp={userStats.xp}
              streak={userStats.streak}
              showProgress
              showStreak
              size="md"
            />
            <Button variant="outline" size="sm" asChild>
              <Link href="/achievements">
                <Trophy className="h-4 w-4 mr-1" />
                Achievements
              </Link>
            </Button>
          </div>
        </div>

        {/* Next Best Action - Always prominent */}
        <Card className={`border-2 ${nextAction.priority === 'high' ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/20' : 'border-primary'}`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${nextAction.priority === 'high' ? 'bg-orange-100 dark:bg-orange-900' : 'bg-primary/10'}`}>
                  <nextAction.icon className={`h-6 w-6 ${nextAction.priority === 'high' ? 'text-orange-600' : 'text-primary'}`} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{nextAction.title}</h2>
                  <p className="text-muted-foreground">{nextAction.description}</p>
                </div>
              </div>
              <Button asChild size="lg">
                <Link href={nextAction.href}>
                  Start Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Due Today</CardDescription>
              <CardTitle className="text-2xl">
                {dueSummary.dueCards}
                {dueSummary.dueCards > 0 && (
                  <Badge variant="destructive" className="ml-2">Review</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                {dueSummary.learningCards} in learning
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>New Cards Available</CardDescription>
              <CardTitle className="text-2xl">{dueSummary.newCards}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                {dueSummary.totalCards} total cards
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Study Time</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {profile.totalStudyMinutes} min
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                Goal: {profile.preferences.dailyGoalMinutes} min/day
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Current Level</CardDescription>
              <CardTitle className="text-2xl">{currentLevel}</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={30} className="h-2" />
              <div className="text-sm text-muted-foreground mt-1">
                30% complete
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modules section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">{currentLevel} Modules</h2>
            <Button variant="outline" asChild>
              <Link href="/learn">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {n5Modules.slice(0, 6).map((module, index) => (
              <Card key={module.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-${module.color}-500`} />
                    <CardTitle className="text-base">{module.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">
                    {module.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {module.lessonIds.length} lessons • {module.estimatedMinutes} min
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/learn/${module.id}`}>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <Progress value={index === 0 ? 50 : index === 1 ? 25 : 0} className="h-1 mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Daily Quests, Study Heatmap, and Weak Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DailyQuests quests={dailyQuests} />
          <StudyHeatmap data={studyData} weeks={12} />
        </div>

        {/* Performance Analysis */}
        <WeakAreas cards={allCards} />

        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/learn')}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">Learn New Content</h3>
                <p className="text-sm text-muted-foreground">Continue lessons</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/review')}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900">
                <RotateCcw className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Review Cards</h3>
                <p className="text-sm text-muted-foreground">
                  {dueSummary.dueCards} cards due
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/practice')}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900">
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold">Practice</h3>
                <p className="text-sm text-muted-foreground">Quiz yourself</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
