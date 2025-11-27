'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, signInAnonymously, createUserWithEmailAndPassword, signInWithEmailAndPassword, type Auth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, type Firestore } from 'firebase/firestore'
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    let firebaseApp;
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }
    return getSdks(firebaseApp);
  }
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  const auth = getAuth(firebaseApp);
  const firestore = getFirestore(firebaseApp);

  // After a user signs up, create a user profile document in Firestore.
  // This is a one-time operation per user.
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      const userProfileRef = doc(firestore, "userProfiles", user.uid);
      const { getDoc } = await import('firebase/firestore');
      const docSnap = await getDoc(userProfileRef);
      if (!docSnap.exists()) {
        try {
          await setDoc(userProfileRef, {
            userId: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            sankalpa: "My journey begins.",
            createdAt: serverTimestamp(),
            lastLoginAt: serverTimestamp(),
          });
        } catch (error) {
          console.error("Error creating user profile:", error);
        }
      } else {
        // If profile exists, update last login time
        try {
            await setDoc(userProfileRef, { lastLoginAt: serverTimestamp() }, { merge: true });
        } catch (error) {
            console.error("Error updating last login:", error);
        }
      }
    }
  });

  return {
    firebaseApp,
    auth,
    firestore
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';

// Re-exporting these from a central place can be convenient
export {
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
}
export type { Auth };
