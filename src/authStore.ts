import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  login: (pwd: string) => boolean;
}

export const useAuthStore = create<AuthState>((set) => ({
  // We check sessionStorage for a primitive persistence to avoid re-typing on refresh
  isAuthenticated: sessionStorage.getItem('auth') === 'true',
  login: (pwd: string) => {
    // Hardcoded static password as requested
    if (pwd === '872343') {
      sessionStorage.setItem('auth', 'true');
      set({ isAuthenticated: true });
      return true;
    }
    return false;
  }
}));
