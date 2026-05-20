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
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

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

          // Check if admin
          // The rules also handle this, but for UI we check here
          // In production we would check a custom claim or a specific admin doc
          const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
          setIsAdmin(adminDoc.exists() || currentUser.email === 'fozi.saiedahmad@gmail.com');
        } else {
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

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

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
    <AuthContext.Provider value={{ user, isAdmin, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
