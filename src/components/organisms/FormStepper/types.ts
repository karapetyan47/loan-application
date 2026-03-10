import { type ElementType } from 'react';

export interface FormStepperProps {
  currentStep: number;
  totalSteps: number;
  icons: readonly ElementType[];
  stepTitle: string;
}
