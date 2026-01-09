/**
 * Firebase Authentication service
 */

import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { firebaseAuth, firebaseDb, isFirebaseConfigured } from './config';
import { UserProfile, DEFAULT_PREFERENCES } from '@/types/user';

const googleProvider = new GoogleAuthProvider();

// Sign in with Google
export async function signInWithGoogle(): Promise<User | null> {
  if (!firebaseAuth || !isFirebaseConfigured()) {
    console.error('Firebase not configured');
    return null;
  }

  try {
    const result = await signInWithPopup(firebaseAuth, googleProvider);
    await createOrUpdateUserProfile(result.user);
    return result.user;
  } catch (error) {
    console.error('Google sign-in error:', error);
    throw error;
  }
}

// Sign in with email/password
export async function signInWithEmail(
  email: string,
  password: string
): Promise<User | null> {
  if (!firebaseAuth || !isFirebaseConfigured()) {
    console.error('Firebase not configured');
    return null;
  }

  try {
    const result = await signInWithEmailAndPassword(firebaseAuth, email, password);
    await createOrUpdateUserProfile(result.user);
    return result.user;
  } catch (error) {
    console.error('Email sign-in error:', error);
    throw error;
  }
}

// Sign up with email/password
export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<User | null> {
  if (!firebaseAuth || !isFirebaseConfigured()) {
    console.error('Firebase not configured');
    return null;
  }

  try {
    const result = await createUserWithEmailAndPassword(firebaseAuth, email, password);

    // Update display name
    await updateProfile(result.user, { displayName });

    await createOrUpdateUserProfile(result.user, displayName);
    return result.user;
  } catch (error) {
    console.error('Email sign-up error:', error);
    throw error;
  }
}

// Sign out
export async function signOut(): Promise<void> {
  if (!firebaseAuth) {
    return;
  }

  try {
    await firebaseSignOut(firebaseAuth);
  } catch (error) {
    console.error('Sign-out error:', error);
    throw error;
  }
}

// Create or update user profile in Firestore
async function createOrUpdateUserProfile(
  user: User,
  displayName?: string
): Promise<void> {
  if (!firebaseDb) return;

  const userRef = doc(firebaseDb, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    // Create new user profile
    const newProfile: Omit<UserProfile, 'createdAt' | 'lastActiveAt'> & {
      createdAt: ReturnType<typeof serverTimestamp>;
      lastActiveAt: ReturnType<typeof serverTimestamp>;
    } = {
      uid: user.uid,
      displayName: displayName || user.displayName || 'Learner',
      email: user.email || '',
      photoURL: user.photoURL || undefined,
      createdAt: serverTimestamp(),
      lastActiveAt: serverTimestamp(),
      onboardingCompleted: false,
      preferences: DEFAULT_PREFERENCES,
      currentStreak: 0,
      longestStreak: 0,
      totalStudyMinutes: 0,
    };

    await setDoc(userRef, newProfile);
  } else {
    // Update last active
    await setDoc(
      userRef,
      { lastActiveAt: serverTimestamp() },
      { merge: true }
    );
  }
}

// Get user profile from Firestore
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!firebaseDb) return null;

  try {
    const userRef = doc(firebaseDb, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const data = userSnap.data();
      return {
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        lastActiveAt: data.lastActiveAt?.toDate() || new Date(),
      } as UserProfile;
    }

    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
}

// Update user profile
export async function updateUserProfile(
  uid: string,
  updates: Partial<UserProfile>
): Promise<void> {
  if (!firebaseDb) return;

  try {
    const userRef = doc(firebaseDb, 'users', uid);
    await setDoc(userRef, { ...updates, lastActiveAt: serverTimestamp() }, { merge: true });
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}

// Subscribe to auth state changes
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  if (!firebaseAuth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(firebaseAuth, callback);
}

// Get current user
export function getCurrentUser(): User | null {
  if (!firebaseAuth) return null;
  return firebaseAuth.currentUser;
}
