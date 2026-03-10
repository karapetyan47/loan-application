import { storageService } from '@/services/StorageService';
import { z } from 'zod';

export const loadValidData = (key: string, schema: z.ZodObject<any>): any => {
  const raw = storageService.get<unknown>(key);
  if (!raw) return {};

  const result = schema.partial().safeParse(raw);
  if (result.success) {
    return result.data;
  }

  storageService.remove(key);
  return {};
};

export const computeValidation = (
  stepsData: Record<number, any>,
  schemas: Record<number, z.ZodSchema>,
) => {
  const isStepValid: Record<number, boolean> = {};
  let lastValidStep = 1;

  const stepKeys = Object.keys(schemas)
    .map(Number)
    .sort((a, b) => a - b);

  for (const step of stepKeys) {
    const schema = schemas[step];
    const data = stepsData[step] || {};
    const isValid = schema.safeParse(data).success;

    isStepValid[step] = isValid;

    if (isValid) {
      lastValidStep = step + 1;
    } else {
      break;
    }
  }

  lastValidStep = Math.min(lastValidStep, stepKeys.length);

  return {
    isStepValid,
    lastValidStep,
  };
};
