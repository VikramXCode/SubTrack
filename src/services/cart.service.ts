import api from '@/lib/api';
import type { Cart } from '@/types';

export const cartService = {
  get: async (): Promise<Cart> => {
    const { data } = await api.get('/cart');
    return data;
  },

  addItem: async (item: {
    productId: number;
    variantId?: number;
    recurringPlanId?: number;
    quantity: number;
  }): Promise<Cart> => {
    const { data } = await api.post('/cart/add', item);
    return data;
  },

  updateItem: async (itemId: number, update: { quantity: number }): Promise<Cart> => {
    const { data } = await api.put(`/cart/${itemId}`, update);
    return data;
  },

  removeItem: async (itemId: number): Promise<Cart> => {
    const { data } = await api.delete(`/cart/${itemId}`);
    return data;
  },

  applyDiscount: async (code: string): Promise<Cart> => {
    const { data } = await api.post('/cart/apply-discount', { code });
    return data;
  },

  removeDiscount: async (): Promise<Cart> => {
    const { data } = await api.delete('/cart/discount');
    return data;
  },

  checkout: async (): Promise<{ subscription: unknown; invoice: unknown }> => {
    const { data } = await api.post('/cart/checkout');
    return data;
  },
};
