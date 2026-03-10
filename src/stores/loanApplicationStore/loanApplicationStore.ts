import { create } from 'zustand';
import { storageService } from '@/services/StorageService';
import { initialState, STORAGE_KEYS, STEP_SCHEMAS } from './constants';
import { computeValidation } from './utils';
import { LoanApplicationState } from './types';

export const useLoanApplicationStore = create<LoanApplicationState>((set) => ({
  ...initialState,
  ...computeValidation(initialState.stepsData, STEP_SCHEMAS),

  setStepData: (step, data) => {
    storageService.set(STORAGE_KEYS.stepData(step), data);
    set((state) => {
      const newStepsData = { ...state.stepsData, [step]: data };
      return {
        stepsData: newStepsData,
        ...computeValidation(newStepsData, STEP_SCHEMAS),
      };
    });
  },

  goToStep: (step) => {
    storageService.set(STORAGE_KEYS.currentStep, step);
    set({ currentStep: step });
  },

  reset: () => {
    Object.keys(STEP_SCHEMAS).forEach((step) => {
      storageService.remove(STORAGE_KEYS.stepData(Number(step)));
    });
    storageService.remove(STORAGE_KEYS.currentStep);

    set({
      currentStep: 1,
      stepsData: {},
      isStepValid: {},
      lastValidStep: 1,
    });
  },
}));
