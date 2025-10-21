// Fix for window.recaptchaVerifier typing
declare global {
  interface Window {
    recaptchaVerifier?: any;
  }
}

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { auth } from '../utils/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: 'user' | 'admin') => Promise<boolean>;
  loginWithOTP: (identifier: string, otp: string) => Promise<boolean>;
  register: (userData: Partial<User>) => Promise<boolean>;
  logout: () => void;
  sendOTP: (identifier: string) => Promise<boolean>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Listen for Firebase auth state changes
  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser: any) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.phoneNumber || firebaseUser.email || 'User',
          email: firebaseUser.email || '',
          phone: firebaseUser.phoneNumber || '',
          role: firebaseUser.email === 'lavsdairy@gmail.com' ? 'admin' : 'user',
          addresses: [],
          createdAt: new Date(firebaseUser.metadata.creationTime || Date.now()),
        });
      } else {
        setUser(null);
      }
    });
    return () => unsub();
  }, []);

  const login = async (identifier: string, password: string, role: 'user' | 'admin' = 'user'): Promise<boolean> => {
    try {
      // Admin login (Firebase email)
      if (role === 'admin' && identifier === 'lavsdairy@gmail.com') {
        await signInWithEmailAndPassword(auth, identifier, password);
        return true;
      }
      // User login (email)
      if (identifier.includes('@')) {
        await signInWithEmailAndPassword(auth, identifier, password);
        return true;
      }
      // User login (phone) not supported with password, must use OTP
      return false;
    } catch {
      return false;
    }
  };

  // For phone login, you must call sendOTP first to get confirmationResult
  let confirmationResult: any = null;
  const loginWithOTP = async (_: string, otp: string): Promise<boolean> => {
    try {
      if (confirmationResult) {
        await confirmationResult.confirm(otp);
        confirmationResult = null;
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const register = async (userData: Partial<User> & { password?: string }): Promise<boolean> => {
    try {
      if (userData.email && userData.password) {
        const cred = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
        if (userData.name) {
          await updateProfile(cred.user, { displayName: userData.name });
        }
        await sendEmailVerification(cred.user);
        return true;
      }
      // For phone registration, must use OTP
      return false;
    } catch {
      return false;
    }
  };

  // For phone, identifier must be in E.164 format (e.g., +919999999999)
  const sendOTP = async (identifier: string): Promise<boolean> => {
    try {
      // RecaptchaVerifier in the modular SDK requires an Auth instance as the third argument.
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        }) as any;
      }
      confirmationResult = await signInWithPhoneNumber(auth, identifier, window.recaptchaVerifier);
      return true;
    } catch (err) {
      console.error('sendOTP error:', err);
      return false;
    }
  };

  const logout = () => {
    signOut(auth);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      loginWithOTP,
      register,
      logout,
      sendOTP,
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider };