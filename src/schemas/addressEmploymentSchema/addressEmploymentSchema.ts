import { z } from 'zod';

export const addressEmploymentSchema = z.object({
  workplace: z.string().min(1, 'required'),
  residentialAddress: z.string().min(1, 'required'),
});

export type AddressEmployment = z.infer<typeof addressEmploymentSchema>;
