'use client';

/**
 * Sidebar - Main navigation sidebar
 */

import { useAppStore } from '@/lib/stores/app-store';
import { useReviewStore } from '@/lib/stores/review-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import {
  Home,
  BookOpen,
  GraduationCap,
  RotateCcw,
  BarChart3,
  Settings,
  Target,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  className?: string;
}

const navItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    title: 'Learn',
    href: '/learn',
    icon: BookOpen,
  },
  {
    title: 'Review',
    href: '/review',
    icon: RotateCcw,
    badge: 'due',
  },
  {
    title: 'Practice',
    href: '/practice',
    icon: Target,
  },
  {
    title: 'Progress',
    href: '/progress',
    icon: BarChart3,
  },
];

const levelItems = [
  { level: 'N5', label: 'N5 - Beginner', color: 'bg-green-500' },
  { level: 'N4', label: 'N4 - Elementary', color: 'bg-blue-500' },
  { level: 'N3', label: 'N3 - Intermediate', color: 'bg-yellow-500' },
  { level: 'N2', label: 'N2 - Upper Int.', color: 'bg-orange-500' },
  { level: 'N1', label: 'N1 - Advanced', color: 'bg-red-500' },
];

export function Sidebar({ className }: SidebarProps) {
  const { sidebarOpen, setSidebarOpen, isMobile, currentLevel, setCurrentLevel } = useAppStore();
  const { dueSummary } = useReviewStore();
  const pathname = usePathname();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Main navigation */}
      <div className="px-3 py-4">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Navigation
        </h2>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-2',
                    isActive && 'bg-secondary'
                  )}
                  onClick={() => isMobile && setSidebarOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                  {item.badge === 'due' && dueSummary.dueCards > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {dueSummary.dueCards}
                    </Badge>
                  )}
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>

      <Separator className="my-2" />

      {/* Level selection */}
      <div className="px-3 py-4">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          JLPT Level
        </h2>
        <nav className="space-y-1">
          {levelItems.map((item) => {
            const isActive = currentLevel === item.level;
            return (
              <Button
                key={item.level}
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-2',
                  isActive && 'bg-secondary'
                )}
                onClick={() => {
                  setCurrentLevel(item.level as any);
                  if (isMobile) setSidebarOpen(false);
                }}
              >
                <span className={cn('w-2 h-2 rounded-full', item.color)} />
                {item.label}
                {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
              </Button>
            );
          })}
        </nav>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Quick stats */}
      <div className="px-3 py-4 border-t">
        <div className="bg-muted rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Due today</span>
            <Badge variant="outline">{dueSummary.dueCards}</Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">New cards</span>
            <Badge variant="outline">{dueSummary.newCards}</Badge>
          </div>
          {dueSummary.leechCards > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Leeches</span>
              <Badge variant="destructive">{dueSummary.leechCards}</Badge>
            </div>
          )}
        </div>
      </div>

      {/* Settings link */}
      <div className="px-3 pb-4">
        <Link href="/settings">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2"
            onClick={() => isMobile && setSidebarOpen(false)}
          >
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </Link>
      </div>
    </div>
  );

  // Mobile: use Sheet
  if (isMobile) {
    return (
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-72">
          {/* Visually hidden for screen readers */}
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Main navigation and JLPT level selection
          </SheetDescription>
          <ScrollArea className="h-full">{sidebarContent}</ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop: fixed sidebar
  return (
    <aside
      className={cn(
        'hidden md:flex w-64 flex-col border-r bg-background',
        className
      )}
    >
      <ScrollArea className="flex-1">{sidebarContent}</ScrollArea>
    </aside>
  );
}

export default Sidebar;
