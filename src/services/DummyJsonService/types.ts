import { AddressEmployment } from '@/schemas/addressEmploymentSchema';
import { LoanParameters } from '@/schemas/loanParametersSchema';
import { PersonalData } from '@/schemas/personalDataSchema';

export interface CategoriesResponse {
  name: string;
  slug: string;
  url: string;
}

export type ProductAddPayload = Partial<LoanParameters> &
  Partial<PersonalData> &
  Partial<AddressEmployment>;
