import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '@/stores/themeStore';
import { clsx } from 'clsx';
import type { ThemeToggleProps } from './types';

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={clsx(
        'relative w-10 h-10 rounded-lg flex items-center justify-center',
        'text-muted-foreground hover:text-foreground',
        'hover:bg-muted transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <span
        className={clsx(
          'absolute transition-all duration-300',
          isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50',
        )}
      >
        <Moon size={18} />
      </span>
      <span
        className={clsx(
          'absolute transition-all duration-300',
          !isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50',
        )}
      >
        <Sun size={18} />
      </span>
    </button>
  );
}
