import { addressEmploymentSchema } from '@/schemas/addressEmploymentSchema';
import { loanParametersSchema } from '@/schemas/loanParametersSchema';
import { personalDataSchema } from '@/schemas/personalDataSchema';
import { storageService } from '@/services/StorageService';
import { loadValidData } from './utils';

import { z } from 'zod';

export const STEP_SCHEMAS: Record<number, z.ZodObject> = {
  1: personalDataSchema,
  2: addressEmploymentSchema,
  3: loanParametersSchema,
};

export const STORAGE_KEYS = {
  currentStep: 'loan:currentStep',
  stepData: (step: number) => `loan:stepData:${step}`,
} as const;

const loadInitialStepsData = (): Record<number, any> => {
  const data: Record<number, any> = {};
  Object.keys(STEP_SCHEMAS).forEach((stepStr) => {
    const step = Number(stepStr);
    data[step] = loadValidData(STORAGE_KEYS.stepData(step), STEP_SCHEMAS[step]);
  });
  return data;
};

export const initialState = {
  currentStep: storageService.get<number>(STORAGE_KEYS.currentStep) ?? 1,
  stepsData: loadInitialStepsData(),
};
