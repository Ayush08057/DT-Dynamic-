import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// Supports Vite environment variables with project credentials as defaults
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDTDQUxde7WyjyBpHGn-txZwNb53OtqItU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dt-dynamic.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dt-dynamic",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dt-dynamic.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "706640239788",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:706640239788:web:32a708797fd20d54ff5309",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-KQJ0EGKG0B"
};

// Initialize Firebase (singleton pattern)
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

// Cloud Storage
export const storage = getStorage(app);

// Analytics (safely initialized with isSupported check for browser compatibility)
export let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // Analytics not supported in this environment
  });
}

export default app;
