import { HttpService } from '@/services/HttpService';
import type { CategoriesResponse, ProductAddPayload } from './types';
import { Envs } from '@/core/envs/envs';

class DummyJsonService extends HttpService {
  constructor(baseUrl: string) {
    super(baseUrl);
  }

  async getCategories(): Promise<CategoriesResponse[]> {
    return this.get<CategoriesResponse[]>('/products/categories');
  }

  async addProduct(payload: ProductAddPayload): Promise<unknown> {
    return this.post<ProductAddPayload, unknown>('/products/add', payload);
  }
}

export const dummyJsonService = new DummyJsonService(Envs.serverUrl);
