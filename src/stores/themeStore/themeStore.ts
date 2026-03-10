import { create } from 'zustand';
import { storageService } from '@/services/StorageService';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = 'app:theme';

function getInitialTheme(): Theme {
  const stored = storageService.get<Theme>(STORAGE_KEY);
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

const initialTheme = getInitialTheme();
applyTheme(initialTheme);

export const useThemeStore = create<ThemeState>((set) => ({
  theme: initialTheme,

  toggleTheme: () => {
    set((state) => {
      const next: Theme = state.theme === 'light' ? 'dark' : 'light';
      storageService.set(STORAGE_KEY, next);
      applyTheme(next);
      return { theme: next };
    });
  },

  setTheme: (theme) => {
    storageService.set(STORAGE_KEY, theme);
    applyTheme(theme);
    set({ theme });
  },
}));
