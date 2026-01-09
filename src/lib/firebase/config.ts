/**
 * Firebase configuration
 *
 * To use your existing Koine Greek Firebase project:
 * 1. Copy the Firebase config values from your existing project
 * 2. Add them to .env.local (see .env.example)
 *
 * Or create a new Firebase project:
 * 1. Go to console.firebase.google.com
 * 2. Create new project
 * 3. Enable Authentication (Google, Email/Password)
 * 4. Enable Firestore Database
 * 5. Copy config to .env.local
 */

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

function initializeFirebase() {
  if (!getApps().length) {
    // Check if config is available
    if (!firebaseConfig.apiKey) {
      console.warn(
        'Firebase config not found. Please add Firebase credentials to .env.local\n' +
        'See .env.example for required variables.'
      );
      // Return dummy values for development without Firebase
      return { app: null, auth: null, db: null };
    }
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }

  auth = getAuth(app);
  db = getFirestore(app);

  return { app, auth, db };
}

const firebase = initializeFirebase();

export { firebase };
export const firebaseApp = firebase.app;
export const firebaseAuth = firebase.auth;
export const firebaseDb = firebase.db;

// Check if Firebase is configured
export const isFirebaseConfigured = (): boolean => {
  return !!firebaseConfig.apiKey && !!firebaseConfig.projectId;
};
