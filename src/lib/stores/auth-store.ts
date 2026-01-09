/**
 * Auth Store - Manages authentication state
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from 'firebase/auth';
import { UserProfile, UserPreferences, DEFAULT_PREFERENCES } from '@/types/user';
import {
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  signOut,
  onAuthStateChange,
  getUserProfile,
  updateUserProfile,
} from '@/lib/firebase/auth';
import { isFirebaseConfigured } from '@/lib/firebase/config';

// Demo user for testing without Firebase
const DEMO_USER = {
  uid: 'demo-user-123',
  email: 'demo@nihongo-mastery.app',
  displayName: 'Demo User',
  photoURL: null,
  emailVerified: true,
} as unknown as User;

const DEMO_PROFILE: UserProfile = {
  uid: 'demo-user-123',
  displayName: 'Demo User',
  email: 'demo@nihongo-mastery.app',
  createdAt: new Date(),
  lastActiveAt: new Date(),
  onboardingCompleted: true,
  preferences: DEFAULT_PREFERENCES,
  currentStreak: 5,
  longestStreak: 12,
  totalStudyMinutes: 420,
};

interface AuthState {
  // State
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  isInitialized: boolean;
  isDemoMode: boolean;
  error: string | null;

  // Actions
  initialize: () => () => void;
  signInGoogle: () => Promise<void>;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string, name: string) => Promise<void>;
  signInDemo: () => void;
  logout: () => Promise<void>;
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      profile: null,
      isLoading: true,
      isInitialized: false,
      isDemoMode: false,
      error: null,

      initialize: () => {
        set({ isLoading: true });

        // Check if Firebase is configured
        if (!isFirebaseConfigured()) {
          // Auto-enable demo mode when Firebase isn't configured
          set({
            user: DEMO_USER,
            profile: DEMO_PROFILE,
            isLoading: false,
            isInitialized: true,
            isDemoMode: true,
          });
          return () => {};
        }

        const unsubscribe = onAuthStateChange(async (user) => {
          if (user) {
            const profile = await getUserProfile(user.uid);
            set({
              user,
              profile,
              isLoading: false,
              isInitialized: true,
              isDemoMode: false,
            });
          } else {
            set({
              user: null,
              profile: null,
              isLoading: false,
              isInitialized: true,
              isDemoMode: false,
            });
          }
        });

        return unsubscribe;
      },

      signInDemo: () => {
        set({
          user: DEMO_USER,
          profile: DEMO_PROFILE,
          isLoading: false,
          isInitialized: true,
          isDemoMode: true,
          error: null,
        });
      },

      signInGoogle: async () => {
        set({ isLoading: true, error: null });
        try {
          const user = await signInWithGoogle();
          if (user) {
            const profile = await getUserProfile(user.uid);
            set({ user, profile, isLoading: false });
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Sign in failed',
            isLoading: false,
          });
          throw error;
        }
      },

      signInEmail: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const user = await signInWithEmail(email, password);
          if (user) {
            const profile = await getUserProfile(user.uid);
            set({ user, profile, isLoading: false });
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Sign in failed',
            isLoading: false,
          });
          throw error;
        }
      },

      signUpEmail: async (email: string, password: string, name: string) => {
        set({ isLoading: true, error: null });
        try {
          const user = await signUpWithEmail(email, password, name);
          if (user) {
            const profile = await getUserProfile(user.uid);
            set({ user, profile, isLoading: false });
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Sign up failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        const { isDemoMode } = get();

        if (isDemoMode) {
          set({ user: null, profile: null, isLoading: false, isDemoMode: false });
          return;
        }

        set({ isLoading: true, error: null });
        try {
          await signOut();
          set({ user: null, profile: null, isLoading: false, isDemoMode: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Sign out failed',
            isLoading: false,
          });
          throw error;
        }
      },

      updatePreferences: async (preferences: Partial<UserPreferences>) => {
        const { profile, user, isDemoMode } = get();
        if (!user || !profile) return;

        const newPreferences = { ...profile.preferences, ...preferences };
        const newProfile = { ...profile, preferences: newPreferences };

        set({ profile: newProfile });

        // Skip Firebase in demo mode
        if (isDemoMode) return;

        try {
          await updateUserProfile(user.uid, { preferences: newPreferences });
        } catch (error) {
          // Revert on error
          set({ profile });
          throw error;
        }
      },

      completeOnboarding: async () => {
        const { profile, user, isDemoMode } = get();
        if (!user || !profile) return;

        const newProfile = { ...profile, onboardingCompleted: true };
        set({ profile: newProfile });

        // Skip Firebase in demo mode
        if (isDemoMode) return;

        try {
          await updateUserProfile(user.uid, { onboardingCompleted: true });
        } catch (error) {
          set({ profile });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'nihongo-auth',
      partialize: (state) => ({
        // Only persist non-sensitive data
        // User and profile are rehydrated from Firebase
      }),
    }
  )
);
