'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'ADMIN' | 'MANAGER' | 'STAFF' | 'CUSTOMER' | 'VISA_AGENT' | 'TICKET_AGENT' | 'GROUP_ORGANISER';

export interface User {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  nationality: string | null;
  role: UserRole;
  isActive: boolean;
  isBanned: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isMounted: boolean;
  isAdmin: boolean;
  isManager: boolean;
  isStaff: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
  nationality?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'sahlaway_user';

// Safe localStorage helpers for sandboxed environments
const safeGetItem = (key: string): string | null => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(key);
    }
  } catch {
    // localStorage not available (sandboxed iframe, private mode, etc.)
    console.warn('[Auth] localStorage not available');
  }
  return null;
};

const safeSetItem = (key: string, value: string): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, value);
    }
  } catch {
    // localStorage not available
    console.warn('[Auth] localStorage not available for writing');
  }
};

const safeRemoveItem = (key: string): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(key);
    }
  } catch {
    // localStorage not available
    console.warn('[Auth] localStorage not available for removal');
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  // Always start with null to avoid hydration mismatch
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  // Load user from localStorage after mount to avoid hydration mismatch
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = safeGetItem(STORAGE_KEY);
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          
          // Validate the stored user against the database
          try {
            const response = await fetch('/api/auth/validate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ userId: parsedUser.id }),
            });
            
            const data = await response.json();
            
            if (data.valid && data.user) {
              // Update user with latest data from server
              setUser(data.user);
              safeSetItem(STORAGE_KEY, JSON.stringify(data.user));
            } else {
              // User no longer valid, clear storage
              console.log('[Auth] Stored user invalid:', data.error);
              safeRemoveItem(STORAGE_KEY);
            }
          } catch (validateError) {
            console.error('[Auth] Validation failed:', validateError);
            // Keep the stored user but they may need to re-login if API fails
            setUser(parsedUser);
          }
        }
      } catch (error) {
        console.error('[Auth] Error loading user:', error);
      }
      setIsLoading(false);
      setIsMounted(true);
    };
    
    loadUser();
  }, []);

  useEffect(() => {
    if (isMounted) {
      if (user) {
        safeSetItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        safeRemoveItem(STORAGE_KEY);
      }
    }
  }, [user, isMounted]);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }

      setUser(data);
      return { success: true };
    } catch {
      return { success: false, error: 'An error occurred during login' };
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return { success: false, error: responseData.error || 'Registration failed' };
      }

      setUser(responseData);
      return { success: true };
    } catch {
      return { success: false, error: 'An error occurred during registration' };
    }
  };

  const logout = () => {
    setUser(null);
    safeRemoveItem(STORAGE_KEY);
  };

  const isAdmin = user?.role === 'ADMIN';
  const isManager = user?.role === 'MANAGER' || isAdmin;
  const isStaff = user?.role === 'STAFF' || isManager;

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      isMounted,
      isAdmin, 
      isManager, 
      isStaff,
      login, 
      register, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
