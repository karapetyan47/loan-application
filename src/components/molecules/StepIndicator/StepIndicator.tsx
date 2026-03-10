import { useTranslation } from 'react-i18next';
import { clsx } from 'clsx';
import type { StepIndicatorProps } from './types';

export function StepIndicator({ current, total, icons = [] }: StepIndicatorProps) {
  const { t } = useTranslation();

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        {Array.from({ length: total }, (_, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < current;
          const isCurrent = stepNum === current;
          const Icon = icons[i];

          return (
            <div key={stepNum} className={clsx('flex items-center', stepNum < total && 'flex-1')}>
              <div
                className={clsx(
                  'w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0',
                  isCompleted && 'bg-primary/30 text-primary scale-90',
                  isCurrent &&
                    'bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/20 scale-110',
                  !isCompleted && !isCurrent && 'bg-muted text-muted-foreground',
                )}
              >
                {isCompleted ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path
                      d="M2.5 7l3.5 3.5 5.5-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : Icon ? (
                  <Icon size={16} />
                ) : (
                  <span className="text-sm">{stepNum}</span>
                )}
              </div>
              {stepNum < total && (
                <div className="flex-1 h-0.5 mx-2 rounded-full overflow-hidden bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: isCompleted ? '100%' : '0%' }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground text-right">
        {t('stepper.step', { current, total })}
      </p>
    </div>
  );
}
