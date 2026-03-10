import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import { dummyJsonService } from '@/services/DummyJsonService';
import type { ProductAddPayload } from '@/services/DummyJsonService/types';

export const useRequestLoan = (options?: UseMutationOptions<unknown, Error, ProductAddPayload>) => {
  return useMutation({
    mutationFn: (data: ProductAddPayload) => dummyJsonService.addProduct(data),
    ...options,
  });
};
