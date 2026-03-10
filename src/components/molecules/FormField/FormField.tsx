import { useTranslation } from 'react-i18next';
import { clsx } from 'clsx';
import type { FormFieldProps } from './types';

export function FormField({ label, error, children, id, required, hint }: FormFieldProps) {
  const { t } = useTranslation();

  const translatedError = error ? t(`errors.${error}`, { defaultValue: error }) : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </label>

      {children}

      {hint && !translatedError && <p className="text-xs text-muted-foreground">{hint}</p>}

      {translatedError && (
        <p
          role="alert"
          className={clsx(
            'text-xs text-destructive flex items-center gap-1',
            'animate-in fade-in slide-in-from-top-1 duration-200',
          )}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <circle cx="6" cy="6" r="5.5" stroke="currentColor" />
            <path
              d="M6 4v3M6 8.5v.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          {translatedError}
        </p>
      )}
    </div>
  );
}
