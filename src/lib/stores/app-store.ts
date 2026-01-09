/**
 * App Store - Manages UI state, display preferences, and navigation
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { JLPTLevel } from '@/types/content';

interface DisplaySettings {
  showRomaji: boolean;
  showFurigana: boolean;
  showEnglish: boolean;
  showGreekLens: boolean;
  registerTrack: 'polite' | 'plain';
}

interface AppState {
  // Display settings (UI toggles)
  displaySettings: DisplaySettings;

  // Navigation state
  currentLevel: JLPTLevel;
  currentModuleId: string | null;
  currentLessonId: string | null;

  // UI state
  sidebarOpen: boolean;
  isMobile: boolean;

  // Session state
  sessionStartTime: Date | null;
  isStudying: boolean;

  // Actions
  setDisplaySetting: <K extends keyof DisplaySettings>(
    key: K,
    value: DisplaySettings[K]
  ) => void;
  toggleRomaji: () => void;
  toggleFurigana: () => void;
  toggleEnglish: () => void;
  toggleGreekLens: () => void;
  setRegisterTrack: (track: 'polite' | 'plain') => void;
  setCurrentLevel: (level: JLPTLevel) => void;
  setCurrentModule: (moduleId: string | null) => void;
  setCurrentLesson: (lessonId: string | null) => void;
  setSidebarOpen: (open: boolean) => void;
  setIsMobile: (isMobile: boolean) => void;
  startStudySession: () => void;
  endStudySession: () => number; // Returns minutes studied
  resetDisplaySettings: () => void;
}

const DEFAULT_DISPLAY_SETTINGS: DisplaySettings = {
  showRomaji: true,
  showFurigana: true,
  showEnglish: true,
  showGreekLens: true, // ON by default for Jonathan
  registerTrack: 'polite',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      displaySettings: DEFAULT_DISPLAY_SETTINGS,
      currentLevel: 'N5',
      currentModuleId: null,
      currentLessonId: null,
      sidebarOpen: true,
      isMobile: false,
      sessionStartTime: null,
      isStudying: false,

      // Actions
      setDisplaySetting: (key, value) => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            [key]: value,
          },
        }));
      },

      toggleRomaji: () => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            showRomaji: !state.displaySettings.showRomaji,
          },
        }));
      },

      toggleFurigana: () => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            showFurigana: !state.displaySettings.showFurigana,
          },
        }));
      },

      toggleEnglish: () => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            showEnglish: !state.displaySettings.showEnglish,
          },
        }));
      },

      toggleGreekLens: () => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            showGreekLens: !state.displaySettings.showGreekLens,
          },
        }));
      },

      setRegisterTrack: (track) => {
        set((state) => ({
          displaySettings: {
            ...state.displaySettings,
            registerTrack: track,
          },
        }));
      },

      setCurrentLevel: (level) => {
        set({ currentLevel: level });
      },

      setCurrentModule: (moduleId) => {
        set({ currentModuleId: moduleId });
      },

      setCurrentLesson: (lessonId) => {
        set({ currentLessonId: lessonId });
      },

      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },

      setIsMobile: (isMobile) => {
        set({ isMobile, sidebarOpen: !isMobile });
      },

      startStudySession: () => {
        set({ sessionStartTime: new Date(), isStudying: true });
      },

      endStudySession: () => {
        const { sessionStartTime } = get();
        if (!sessionStartTime) return 0;

        const now = new Date();
        const minutes = Math.floor(
          (now.getTime() - sessionStartTime.getTime()) / (1000 * 60)
        );

        set({ sessionStartTime: null, isStudying: false });
        return minutes;
      },

      resetDisplaySettings: () => {
        set({ displaySettings: DEFAULT_DISPLAY_SETTINGS });
      },
    }),
    {
      name: 'nihongo-app',
      partialize: (state) => ({
        displaySettings: state.displaySettings,
        currentLevel: state.currentLevel,
        currentModuleId: state.currentModuleId,
        currentLessonId: state.currentLessonId,
      }),
    }
  )
);

// Selector hooks for common patterns
export const useDisplaySettings = () => useAppStore((state) => state.displaySettings);
export const useCurrentLevel = () => useAppStore((state) => state.currentLevel);

// Convenience selectors for individual display settings
export const useShowRomaji = () => useAppStore((state) => state.displaySettings.showRomaji);
export const useShowFurigana = () => useAppStore((state) => state.displaySettings.showFurigana);
export const useShowEnglish = () => useAppStore((state) => state.displaySettings.showEnglish);
export const useShowGreekLens = () => useAppStore((state) => state.displaySettings.showGreekLens);
export const useRegisterTrack = () => useAppStore((state) => state.displaySettings.registerTrack);
