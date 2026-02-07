import api from '@/lib/api';
import type { Subscription, CreateSubscriptionData, UpsellData } from '@/types';

export const subscriptionService = {
  getAll: async (): Promise<Subscription[]> => {
    const { data } = await api.get('/subscriptions');
    return data;
  },

  getById: async (id: number): Promise<Subscription> => {
    const { data } = await api.get(`/subscriptions/${id}`);
    return data;
  },

  create: async (subscription: CreateSubscriptionData): Promise<Subscription> => {
    const { data } = await api.post('/subscriptions', subscription);
    return data;
  },

  update: async (id: number, subscription: Partial<CreateSubscriptionData>): Promise<Subscription> => {
    const { data } = await api.put(`/subscriptions/${id}`, subscription);
    return data;
  },

  send: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/send`);
    return data;
  },

  confirm: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/confirm`);
    return data;
  },

  createInvoice: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/create-invoice`);
    return data;
  },

  renew: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/renew`);
    return data;
  },

  upsell: async (id: number, upsellData: UpsellData): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/upsell`, upsellData);
    return data;
  },

  cancel: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/cancel`);
    return data;
  },

  close: async (id: number): Promise<Subscription> => {
    const { data } = await api.post(`/subscriptions/${id}/close`);
    return data;
  },

  getHistory: async (id: number): Promise<Subscription[]> => {
    const { data } = await api.get(`/subscriptions/${id}/history`);
    return data;
  },
};
