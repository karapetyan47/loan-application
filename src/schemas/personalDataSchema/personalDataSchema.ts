import { z } from 'zod';

export const personalDataSchema = z.object({
  phone: z.string().regex(/^0\d{3} \d{3} \d{3}$/, 'invalidPhone'),
  firstName: z.string().trim().min(1, 'required'),
  lastName: z.string().trim().min(1, 'required'),
  gender: z.enum(['Male', 'Female'], { error: 'required' }),
});

export type PersonalData = z.infer<typeof personalDataSchema>;
