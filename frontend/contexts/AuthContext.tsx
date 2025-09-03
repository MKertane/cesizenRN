import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

type User = { id: number; email: string };
type AuthContextType = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, confirmPassword: string) => Promise<void>;
  logout: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const stored = await SecureStore.getItemAsync('auth_token');
      const storedUser = await SecureStore.getItemAsync('auth_user');
      if (stored && storedUser) {
        setToken(stored);
        setUser(JSON.parse(storedUser));
      }
      setIsLoading(false);
    })();
  }, []);

  async function login(email: string, password: string) {
    const res = await axios.post(`${API_URL}/api/auth/login`, { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    await SecureStore.setItemAsync('auth_token', res.data.token);
    await SecureStore.setItemAsync('auth_user', JSON.stringify(res.data.user));
  }

  async function register(email: string, password: string, confirmPassword: string) {
    const res = await axios.post(`${API_URL}/api/auth/register`, { email, password, confirmPassword });
    setToken(res.data.token);
    setUser(res.data.user);
    await SecureStore.setItemAsync('auth_token', res.data.token);
    await SecureStore.setItemAsync('auth_user', JSON.stringify(res.data.user));
  }

  async function logout() {
    setToken(null);
    setUser(null);
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('auth_user');
  }

  async function requestPasswordReset(email: string) {
    await axios.post(`${API_URL}/api/auth/forgot-password`, { email });
  }

  const value = { user, token, isLoading, login, register, logout, requestPasswordReset };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
