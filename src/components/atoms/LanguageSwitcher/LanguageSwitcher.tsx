import { useTranslation } from 'react-i18next';
import { clsx } from 'clsx';
import { Globe } from 'lucide-react';
import { LANGUAGES, DEFAULT_LANGUAGE } from './constants';
import type { LanguageSwitcherProps } from './types';

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();
  const current = i18n.language?.slice(0, 2) ?? DEFAULT_LANGUAGE;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    void i18n.changeLanguage(e.target.value);
  };

  return (
    <div className={clsx('relative flex items-center', className)}>
      <Globe
        size={14}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10"
      />
      <select
        value={current}
        onChange={handleChange}
        aria-label="Select language"
        className={clsx(
          'h-9 pl-7 pr-7 rounded-lg border border-input bg-background text-foreground text-xs font-medium',
          'appearance-none cursor-pointer',
          'hover:border-primary hover:bg-muted',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
          'transition-all duration-200',
        )}
      >
        {LANGUAGES.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
