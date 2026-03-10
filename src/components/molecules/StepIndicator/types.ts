import type { ElementType } from 'react';

export interface StepIndicatorProps {
  current: number;
  total: number;
  icons?: readonly ElementType[] | ElementType[];
}
