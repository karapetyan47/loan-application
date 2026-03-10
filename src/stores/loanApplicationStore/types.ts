export interface LoanApplicationState {
  currentStep: number;
  stepsData: Record<number, any>;

  isStepValid: Record<number, boolean>;
  lastValidStep: number;

  setStepData: (step: number, data: any) => void;
  goToStep: (step: number) => void;
  reset: () => void;
}
