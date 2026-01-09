'use client';

/**
 * AppShell - Main application layout wrapper
 */

import { useEffect } from 'react';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useAppStore } from '@/lib/stores/app-store';
import { useReviewStore } from '@/lib/stores/review-store';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  /** Hide sidebar (for auth pages) */
  hideSidebar?: boolean;
  /** Hide header (for full-screen modes) */
  hideHeader?: boolean;
  className?: string;
}

export function AppShell({
  children,
  hideSidebar = false,
  hideHeader = false,
  className,
}: AppShellProps) {
  const { initialize, user, isInitialized } = useAuthStore();
  const { setIsMobile } = useAppStore();
  const { loadCards } = useReviewStore();

  // Initialize auth on mount
  useEffect(() => {
    const unsubscribe = initialize();
    return () => unsubscribe();
  }, [initialize]);

  // Load cards when user is authenticated
  useEffect(() => {
    if (user) {
      loadCards(user.uid);
    }
  }, [user, loadCards]);

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsMobile]);

  // Show loading while initializing
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <span className="text-6xl">🇯🇵</span>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Header */}
      {!hideHeader && <Header />}

      <div className="flex flex-1">
        {/* Sidebar */}
        {!hideSidebar && user && <Sidebar />}

        {/* Main content */}
        <main
          className={cn(
            'flex-1 overflow-auto',
            className
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;
