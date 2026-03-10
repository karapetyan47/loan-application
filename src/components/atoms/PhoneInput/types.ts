import { type ComponentPropsWithoutRef } from 'react';

export interface PhoneInputProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'onChange' | 'value'
> {
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
}
