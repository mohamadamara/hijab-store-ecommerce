import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  User
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from './firebase';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  accessDenied: boolean;
  loading: boolean;
  signInWithGoogle: (mode?: 'auto' | 'popup' | 'redirect') => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL || '').toLowerCase().trim();

  const syncUserToFirestore = async (firebaseUser: User | null) => {
    if (!firebaseUser?.uid) {
      console.error('[Auth] Invalid user passed to syncUserToFirestore:', firebaseUser);
      return;
    }

    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        await setDoc(userRef, {
          userId: firebaseUser.uid,
          email: firebaseUser.email ?? null,
          displayName: firebaseUser.displayName ?? null,
          photoURL: firebaseUser.photoURL ?? null,
          role: 'customer',
          createdAt: serverTimestamp()
        });
        console.log(`[Auth] Created Firestore user document for uid=${firebaseUser.uid}`);
      } else {
        await setDoc(
          userRef,
          {
            email: firebaseUser.email ?? null,
            displayName: firebaseUser.displayName ?? null,
            photoURL: firebaseUser.photoURL ?? null,
            lastLoginAt: serverTimestamp()
          },
          { merge: true }
        );
        console.log(`[Auth] Updated Firestore user document for uid=${firebaseUser.uid}`);
      }
    } catch (error) {
      console.error('[Auth] Failed writing user document to Firestore:', error);
      throw error;
    }
  };

  useEffect(() => {
    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result?.user) {
          console.log('[Auth] Redirect sign-in completed for:', result.user.email);
        } else {
          console.log('[Auth] No redirect sign-in result found on load.');
        }
      } catch (error) {
        console.error('[Auth] getRedirectResult failed:', error);
      }
    };

    void handleRedirectResult();

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);

        if (currentUser) {
          await syncUserToFirestore(currentUser);

          const currentEmail = (currentUser.email || '').toLowerCase().trim();
          const isOwnerByEnv = Boolean(adminEmail && currentEmail === adminEmail);
          const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
          const resolvedAdmin = isOwnerByEnv || adminDoc.exists();

          if (!resolvedAdmin) {
            setAccessDenied(true);
            setIsAdmin(false);
            await signOut(auth);
            setUser(null);
          } else {
            setAccessDenied(false);
            setIsAdmin(true);
          }
        } else {
          setAccessDenied(false);
          setIsAdmin(false);
        }
      } catch (error) {
        console.error('[Auth] Error inside onAuthStateChanged handler:', error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (mode: 'auto' | 'popup' | 'redirect' = 'auto') => {
    const provider = new GoogleAuthProvider();
    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (mode === 'redirect') {
      await signInWithRedirect(auth, provider);
      return;
    }

    if (mode === 'popup') {
      await signInWithPopup(auth, provider);
      return;
    }

    if (!isLocalhost) {
      try {
        console.log('[Auth] Using signInWithRedirect in non-local environment.');
        await signInWithRedirect(auth, provider);
      } catch (error) {
        console.error('[Auth] signInWithRedirect failed:', error);
        throw error;
      }
      return;
    }

    try {
      await signInWithPopup(auth, provider);
      console.log('[Auth] signInWithPopup succeeded.');
    } catch (error: any) {
      const code = error?.code as string | undefined;
      const shouldFallbackToRedirect = [
        'auth/popup-blocked',
        'auth/popup-closed-by-user',
        'auth/cancelled-popup-request',
        'auth/operation-not-supported-in-this-environment',
      ].includes(code || '');

      if (shouldFallbackToRedirect) {
        try {
          console.warn('[Auth] Popup flow failed, falling back to redirect:', code);
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirectError) {
          console.error('[Auth] Redirect fallback failed:', redirectError);
          throw redirectError;
        }
      }

      console.error('[Auth] signInWithPopup failed:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      console.log('[Auth] User signed out successfully.');
    } catch (error) {
      console.error('[Auth] Sign out failed:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, accessDenied, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
