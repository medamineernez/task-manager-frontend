import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;
  isRefreshingToken: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => void;
  setToken: (token: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isCheckingAuth: false,
      isRefreshingToken: false,

      login: async (user: User, token: string) => {
        set({ user, token, isAuthenticated: true });
        localStorage.setItem('auth_token', token);
        
        // Set cookie via API route
        try {
          await fetch('/api/auth/set-cookie', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token }),
          });
        } catch (error) {
          console.error('Failed to set auth cookie:', error);
        }
      },

      logout: async () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('auth_token');
        
        try {
          await fetch('/api/auth/set-cookie', {
            method: 'DELETE',
          });
        } catch (error) {
          console.error('Failed to clear auth cookie:', error);
        }
      },

      setToken: async (token: string) => {
        set({ token });
        localStorage.setItem('auth_token', token);
        
        // Set cookie via API route
        try {
          await fetch('/api/auth/set-cookie', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token }),
          });
        } catch (error) {
          console.error('Failed to set auth cookie:', error);
        }
      },


      checkAuth: () => {
        set({ isCheckingAuth: true });
        const token = localStorage.getItem('auth_token');
        setTimeout(() => {
          if (token) {
            const user = get().user;
            if (user) {
              set({ token, isAuthenticated: true, isCheckingAuth: false });
              return;
            }
          }
          set({ user: null, token: null, isAuthenticated: false, isCheckingAuth: false });
        }, 0);
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
