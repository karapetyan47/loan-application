import { z } from 'zod';

export const loanParametersSchema = z.object({
  amount: z.number().min(200).max(1000),
  term: z.number().min(10).max(30),
});

export type LoanParameters = z.infer<typeof loanParametersSchema>;
