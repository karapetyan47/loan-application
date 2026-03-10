import { clsx } from 'clsx';
import type { SliderProps } from './types';

export function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  error,
  className,
  id,
  'aria-label': ariaLabel,
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={clsx('relative w-full', className)}>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={ariaLabel}
        className={clsx(
          'w-full h-2 appearance-none rounded-full cursor-pointer',
          'bg-muted',
          '[&::-webkit-slider-thumb]:appearance-none',
          '[&::-webkit-slider-thumb]:w-5',
          '[&::-webkit-slider-thumb]:h-5',
          '[&::-webkit-slider-thumb]:rounded-full',
          '[&::-webkit-slider-thumb]:bg-primary',
          '[&::-webkit-slider-thumb]:shadow-md',
          '[&::-webkit-slider-thumb]:cursor-pointer',
          '[&::-webkit-slider-thumb]:transition-transform',
          '[&::-webkit-slider-thumb]:hover:scale-110',
          '[&::-moz-range-thumb]:w-5',
          '[&::-moz-range-thumb]:h-5',
          '[&::-moz-range-thumb]:rounded-full',
          '[&::-moz-range-thumb]:bg-primary',
          '[&::-moz-range-thumb]:border-0',
          '[&::-moz-range-thumb]:cursor-pointer',
          error && 'ring-2 ring-destructive',
        )}
      />
      <style>{`
        input[type='range']#${id ?? 'slider'} {
          background: linear-gradient(
            to right,
            var(--color-primary) 0%,
            var(--color-primary) ${percentage}%,
            var(--color-muted) ${percentage}%,
            var(--color-muted) 100%
          );
        }
      `}</style>
    </div>
  );
}
