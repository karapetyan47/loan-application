import { Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import type { SelectProps } from './types';

export function AppSelect({
  options,
  value,
  onChange,
  placeholder,
  isLoading,
  disabled,
  error,
  className,
  id,
}: SelectProps) {
  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
          <Loader2 size={16} className="animate-spin text-muted-foreground" />
        </div>
      )}
      <select
        id={id}
        value={value ?? ''}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled || isLoading}
        className={clsx(
          'w-full h-10 px-3 pr-8 rounded-lg border bg-background text-foreground text-sm appearance-none cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
          'transition-colors duration-150',
          error ? 'border-destructive focus:ring-destructive' : 'border-input hover:border-primary',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className,
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {!isLoading && (
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 4l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
