import api from '@/lib/api';
import type { PortalOrder } from '@/types';

export const portalOrderService = {
  getAll: async (): Promise<PortalOrder[]> => {
    const { data } = await api.get('/my/orders');
    return data;
  },

  getById: async (id: number): Promise<PortalOrder> => {
    const { data } = await api.get(`/my/orders/${id}`);
    return data;
  },

  renew: async (id: number): Promise<PortalOrder> => {
    const { data } = await api.post(`/my/orders/${id}/renew`);
    return data;
  },

  close: async (id: number): Promise<PortalOrder> => {
    const { data } = await api.post(`/my/orders/${id}/close`);
    return data;
  },
};
