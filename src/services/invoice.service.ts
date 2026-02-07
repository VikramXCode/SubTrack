import api from '@/lib/api';
import type { Invoice } from '@/types';

export const invoiceService = {
  getById: async (id: number): Promise<Invoice> => {
    const { data } = await api.get(`/invoices/${id}`);
    return data;
  },

  confirm: async (id: number): Promise<Invoice> => {
    const { data } = await api.post(`/invoices/${id}/confirm`);
    return data;
  },

  cancel: async (id: number): Promise<Invoice> => {
    const { data } = await api.post(`/invoices/${id}/cancel`);
    return data;
  },

  resetToDraft: async (id: number): Promise<Invoice> => {
    const { data } = await api.post(`/invoices/${id}/reset-draft`);
    return data;
  },

  pay: async (id: number, paymentData?: { paymentMethod?: string }): Promise<Invoice> => {
    const { data } = await api.post(`/invoices/${id}/pay`, paymentData || {});
    return data;
  },
};
