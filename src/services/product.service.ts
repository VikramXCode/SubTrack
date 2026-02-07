import api from '@/lib/api';
import type { Product, CreateProductData } from '@/types';

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await api.get('/products');
    return data;
  },

  getById: async (id: number): Promise<Product> => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  create: async (product: CreateProductData): Promise<Product> => {
    const { data } = await api.post('/products', product);
    return data;
  },

  update: async (id: number, product: Partial<CreateProductData>): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, product);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/products/${id}`);
  },

  archive: async (id: number): Promise<Product> => {
    const { data } = await api.patch(`/products/${id}/archive`);
    return data;
  },
};
