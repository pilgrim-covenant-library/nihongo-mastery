'use client';

/**
 * StudyHeatmap - GitHub-style activity visualization
 *
 * Shows study activity over the past 12 weeks with:
 * - Color intensity based on review count
 * - Hover tooltips with daily breakdown
 * - Summary statistics
 */

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { format, subDays, startOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { Flame, Calendar, Target } from 'lucide-react';

interface StudyDay {
  date: Date;
  reviews: number;
  minutes: number;
  accuracy?: number;
}

interface StudyHeatmapProps {
  data: StudyDay[];
  weeks?: number;
  className?: string;
}

// Intensity levels based on review count
function getIntensityLevel(reviews: number): number {
  if (reviews === 0) return 0;
  if (reviews <= 10) return 1;
  if (reviews <= 25) return 2;
  if (reviews <= 50) return 3;
  if (reviews <= 100) return 4;
  return 5;
}

// Get color class for intensity
function getIntensityColor(level: number): string {
  switch (level) {
    case 0:
      return 'bg-muted hover:bg-muted/80';
    case 1:
      return 'bg-green-200 dark:bg-green-900/50 hover:bg-green-300 dark:hover:bg-green-900/70';
    case 2:
      return 'bg-green-300 dark:bg-green-800/60 hover:bg-green-400 dark:hover:bg-green-800/80';
    case 3:
      return 'bg-green-400 dark:bg-green-700/70 hover:bg-green-500 dark:hover:bg-green-700/90';
    case 4:
      return 'bg-green-500 dark:bg-green-600/80 hover:bg-green-600 dark:hover:bg-green-600';
    case 5:
      return 'bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-400';
    default:
      return 'bg-muted';
  }
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function StudyHeatmap({ data, weeks = 12, className }: StudyHeatmapProps) {
  const [hoveredDay, setHoveredDay] = useState<StudyDay | null>(null);

  // Generate calendar grid
  const calendarData = useMemo(() => {
    const today = new Date();
    const startDate = startOfWeek(subDays(today, (weeks - 1) * 7));
    const endDate = today;

    const allDays = eachDayOfInterval({ start: startDate, end: endDate });

    // Create a map of date strings to study data
    const dataMap = new Map<string, StudyDay>();
    data.forEach((day) => {
      const dateKey = format(day.date, 'yyyy-MM-dd');
      dataMap.set(dateKey, day);
    });

    // Generate weeks array
    const weeksArray: StudyDay[][] = [];
    let currentWeek: StudyDay[] = [];

    allDays.forEach((date, index) => {
      const dateKey = format(date, 'yyyy-MM-dd');
      const dayData = dataMap.get(dateKey) || {
        date,
        reviews: 0,
        minutes: 0,
      };

      currentWeek.push(dayData);

      // New week starts on Sunday
      if (date.getDay() === 6 || index === allDays.length - 1) {
        weeksArray.push(currentWeek);
        currentWeek = [];
      }
    });

    return weeksArray;
  }, [data, weeks]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalReviews = data.reduce((sum, d) => sum + d.reviews, 0);
    const totalMinutes = data.reduce((sum, d) => sum + d.minutes, 0);
    const daysActive = data.filter((d) => d.reviews > 0).length;
    const avgAccuracy =
      data.filter((d) => d.accuracy).length > 0
        ? Math.round(
            data.filter((d) => d.accuracy).reduce((sum, d) => sum + (d.accuracy || 0), 0) /
              data.filter((d) => d.accuracy).length
          )
        : null;

    // Calculate current streak
    let currentStreak = 0;
    const sortedDays = [...data].sort((a, b) => b.date.getTime() - a.date.getTime());
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const day of sortedDays) {
      const dayDate = new Date(day.date);
      dayDate.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today.getTime() - dayDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === currentStreak && day.reviews > 0) {
        currentStreak++;
      } else if (diffDays > currentStreak) {
        break;
      }
    }

    return {
      totalReviews,
      totalMinutes,
      daysActive,
      avgAccuracy,
      currentStreak,
    };
  }, [data]);

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="h-5 w-5" />
          Study Activity
        </CardTitle>
        <CardDescription>Your learning activity over the past {weeks} weeks</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Stats row */}
        <div className="flex flex-wrap gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1.5">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="font-semibold">{stats.totalReviews}</span>
            <span className="text-muted-foreground">reviews</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-semibold">{stats.daysActive}</span>
            <span className="text-muted-foreground">days active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-orange-500" />
            <span className="font-semibold">{stats.currentStreak}</span>
            <span className="text-muted-foreground">day streak</span>
          </div>
          {stats.avgAccuracy !== null && (
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-green-500">{stats.avgAccuracy}%</span>
              <span className="text-muted-foreground">avg accuracy</span>
            </div>
          )}
        </div>

        {/* Heatmap grid */}
        <div className="overflow-x-auto scrollbar-thin">
          <div className="flex gap-1">
            {/* Weekday labels */}
            <div className="flex flex-col gap-1 mr-2 text-xs text-muted-foreground">
              {WEEKDAYS.map((day, i) => (
                <div
                  key={day}
                  className="h-3 flex items-center"
                  style={{ visibility: i % 2 === 1 ? 'visible' : 'hidden' }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar weeks */}
            <div className="flex gap-1">
              {calendarData.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => {
                    const level = getIntensityLevel(day.reviews);
                    const isToday = isSameDay(day.date, new Date());

                    return (
                      <Tooltip key={dayIndex}>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              'w-3 h-3 rounded-sm cursor-pointer transition-colors',
                              getIntensityColor(level),
                              isToday && 'ring-1 ring-primary ring-offset-1'
                            )}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="text-center">
                            <p className="font-medium">{format(day.date, 'MMM d, yyyy')}</p>
                            <p className="text-sm">
                              {day.reviews > 0
                                ? `${day.reviews} reviews`
                                : 'No activity'}
                            </p>
                            {day.minutes > 0 && (
                              <p className="text-xs text-muted-foreground">
                                {day.minutes} min studied
                              </p>
                            )}
                            {day.accuracy !== undefined && (
                              <p className="text-xs text-green-500">
                                {day.accuracy}% accuracy
                              </p>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
          <span>Less</span>
          {[0, 1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={cn('w-3 h-3 rounded-sm', getIntensityColor(level))}
            />
          ))}
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Generate mock study data for demo purposes
 */
export function generateMockStudyData(weeks: number = 12): StudyDay[] {
  const data: StudyDay[] = [];
  const today = new Date();
  const daysCount = weeks * 7;

  for (let i = 0; i < daysCount; i++) {
    const date = subDays(today, i);

    // Random activity with some patterns
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const baseChance = isWeekend ? 0.6 : 0.8;

    if (Math.random() < baseChance) {
      const reviews = Math.floor(Math.random() * 80) + 5;
      const minutes = Math.floor(reviews * 0.8 + Math.random() * 20);
      const accuracy = Math.floor(70 + Math.random() * 30);

      data.push({
        date,
        reviews,
        minutes,
        accuracy,
      });
    }
  }

  return data;
}

export default StudyHeatmap;
