"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  createdAt: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
}

interface AuthContextType extends AuthState {
  login: (email: string, pass: string) => boolean;
  register: (email: string, pass: string, name: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({ isAuthenticated: false, user: null });

  useEffect(() => {
    const saved = localStorage.getItem('otakubox_auth_session');
    if (saved) {
      try {
        setAuthState(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('otakubox_auth_session', JSON.stringify(authState));
  }, [authState]);

  const login = (email: string, pass: string) => {
    const usersStr = localStorage.getItem('otakubox_users') || '[]';
    const users = JSON.parse(usersStr);
    const user = users.find((u: any) => u.email === email && u.password === pass);
    
    if (user) {
      setAuthState({
        isAuthenticated: true,
        user: { 
          id: user.id,
          name: user.name, 
          email: user.email, 
          avatar: '/images/avatar_placeholder.webp',
          createdAt: user.createdAt 
        }
      });
      return true;
    }
    return false;
  };

  const register = (email: string, pass: string, name: string) => {
    const usersStr = localStorage.getItem('otakubox_users') || '[]';
    const users = JSON.parse(usersStr);
    
    if (users.find((u: any) => u.email === email)) {
      return false; // Email exists
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      password: pass,
      name,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('otakubox_users', JSON.stringify(users));

    setAuthState({
      isAuthenticated: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        avatar: '/images/avatar_placeholder.webp',
        createdAt: newUser.createdAt
      }
    });
    return true;
  };

  const logout = () => {
    setAuthState({ isAuthenticated: false, user: null });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
