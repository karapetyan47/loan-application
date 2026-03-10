import { IMaskInput } from 'react-imask';
import { clsx } from 'clsx';
import type { PhoneInputProps } from './types';

export function PhoneInput({ value = '', onChange, error, className, ...props }: PhoneInputProps) {
  return (
    <IMaskInput
      mask="0000 000 000"
      value={value}
      onAccept={(val: string) => onChange?.(val)}
      placeholder="0XXX XXX XXX"
      className={clsx(
        'w-full h-10 px-3 rounded-lg border bg-background text-foreground text-sm',
        'placeholder:text-muted-foreground',
        'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1',
        'transition-colors duration-150',
        error ? 'border-destructive focus:ring-destructive' : 'border-input hover:border-primary',
        className,
      )}
      {...(props as object)}
    />
  );
}
