import { Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { STEP_ICONS, STEP_TITLES, TOTAL_STEPS } from './constants';
import { FormStepper } from '@/components/organisms/FormStepper';

export function FormStepperLayout() {
  const { t } = useTranslation();
  const location = useLocation();
  const { lastValidStep } = useLoanApplicationStore();

  const match = location.pathname.match(/\/step\/(\d+)/);
  const stepParam = match ? match[1] : '1';
  const currentStep = Math.max(1, Math.min(TOTAL_STEPS, Number(stepParam) || 1));
  const stepTitle = t(STEP_TITLES[currentStep - 1]);

  if (currentStep > lastValidStep) {
    return <Navigate to={`/step/${lastValidStep}`} replace />;
  }

  return (
    <FormStepper
      currentStep={currentStep}
      totalSteps={TOTAL_STEPS}
      icons={STEP_ICONS}
      stepTitle={stepTitle}
    />
  );
}
