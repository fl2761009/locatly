'use client';

import { createContext, useContext, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/shared/Header';
import type { AuthUser } from '@/hooks/useAuth';

interface AuthContextType {
  currentUser: AuthUser | null;
  isLoadingUsers: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { currentUser, isLoadingUsers, login, logout } = useAuth();

  return (
    <AuthContext.Provider value={{ currentUser, isLoadingUsers, login, logout }}>
      <Header
        currentUser={currentUser}
        onLogin={login}
        onLogout={logout}
        isLoadingUsers={isLoadingUsers}
      />
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
