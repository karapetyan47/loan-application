import { Outlet } from 'react-router-dom';
import { StepIndicator } from '@/components/molecules/StepIndicator';
import { type FormStepperProps } from './types';

export function FormStepper({ currentStep, totalSteps, icons, stepTitle }: FormStepperProps) {
  return (
    <div className="flex-1 flex items-start justify-center py-8 px-4">
      <div className="w-full max-w-xl">
        <div className="bg-card rounded-2xl shadow-sm border border-border p-6 sm:p-8">
          <StepIndicator current={currentStep} total={totalSteps} icons={icons} />
          <h1 className="text-2xl font-bold text-foreground mb-6">{stepTitle}</h1>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
