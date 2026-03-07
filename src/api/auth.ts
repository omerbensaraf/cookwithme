/**
 * Firebase Auth — flavors-of-the-world-e8798
 *
 * Web:    signInWithPopup  (works in browser / Expo web)
 * Native: signInWithCredential via expo-auth-session (add later for iOS/Android)
 */

import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey:            process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialise once — safe to call multiple times (hot reload)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

export { auth };

export const AuthService = {
  // ─── Email / Password ──────────────────────────────────────────────────────
  signInEmail: (email: string, password: string) =>
    signInWithEmailAndPassword(auth, email, password),

  signUpEmail: (email: string, password: string) =>
    createUserWithEmailAndPassword(auth, email, password),

  // ─── Google ────────────────────────────────────────────────────────────────
  /**
   * Opens the Google OAuth popup on web.
   * Returns a UserCredential — result.user has: uid, displayName, email, photoURL
   *
   * For native iOS/Android add @react-native-google-signin/google-signin later.
   */
  signInGoogle: async () => {
    if (Platform.OS !== 'web') {
      throw new Error('Google Sign-In popup is web-only. Use Expo Auth Session for native.');
    }
    const provider = new GoogleAuthProvider();
    provider.addScope('profile');
    provider.addScope('email');
    return signInWithPopup(auth, provider);
  },

  // ─── Sign out ──────────────────────────────────────────────────────────────
  signOut: () => firebaseSignOut(auth),

  // ─── Auth state listener (call in app root to auto-restore session) ────────
  onAuthStateChanged: (cb: (user: FirebaseUser | null) => void) =>
    onAuthStateChanged(auth, cb),

  getCurrentUser: () => auth.currentUser,

  isConfigured: () => !!process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
};
