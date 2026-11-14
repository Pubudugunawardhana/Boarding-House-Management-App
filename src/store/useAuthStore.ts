import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { MOCK_USER } from '@/data/mock';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
  hasHydrated: boolean;
  setRememberMe: (value: boolean) => void;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  setHasHydrated: (value: boolean) => void;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      rememberMe: true,
      hasHydrated: false,

      setRememberMe: (value) => set({ rememberMe: value }),

      login: async (email, password) => {
        const trimmed = email.trim();
        if (!trimmed || !/^\S+@\S+\.\S+$/.test(trimmed)) {
          return { ok: false, error: 'Please enter a valid email address.' };
        }
        if (password.length < 4) {
          return { ok: false, error: 'Password must be at least 4 characters.' };
        }
        await wait(600); // simulate network
        const displayName = trimmed.toLowerCase() === MOCK_USER.email ? MOCK_USER.name : nameFromEmail(trimmed);
        set({
          user: { ...MOCK_USER, email: trimmed, name: displayName },
          isAuthenticated: true,
        });
        return { ok: true };
      },

      loginWithGoogle: async () => {
        await wait(600);
        set({ user: MOCK_USER, isAuthenticated: true });
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'rentsync-auth',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      // Only keep the session across launches when "Remember me" is on.
      partialize: (s) =>
        s.rememberMe
          ? { user: s.user, isAuthenticated: s.isAuthenticated, rememberMe: s.rememberMe }
          : { rememberMe: s.rememberMe },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'there';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p[0]!.toUpperCase() + p.slice(1))
    .join(' ');
}
