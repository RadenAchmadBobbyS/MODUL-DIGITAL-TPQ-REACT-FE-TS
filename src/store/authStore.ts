import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  nickname: string | null;
  role: 'santri' | 'guru' | null;
  isLoggedIn: boolean;
  login: (nickname: string, role: 'santri' | 'guru') => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      nickname: null,
      role: null,
      isLoggedIn: false,
      login: (nickname, role) => set({ nickname, role, isLoggedIn: true }),
      logout: () => set({ nickname: null, role: null, isLoggedIn: false }),
    }),
    {
      name: 'tpq_auth',
    }
  )
);
