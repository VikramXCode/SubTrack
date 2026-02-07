import api from '@/lib/api';
import type { Contact, CreateContactData } from '@/types';

export const contactService = {
  getAll: async (): Promise<Contact[]> => {
    const { data } = await api.get('/contacts');
    return data;
  },

  getById: async (id: number): Promise<Contact> => {
    const { data } = await api.get(`/contacts/${id}`);
    return data;
  },

  create: async (contact: CreateContactData): Promise<Contact> => {
    const { data } = await api.post('/contacts', contact);
    return data;
  },

  update: async (id: number, contact: Partial<CreateContactData>): Promise<Contact> => {
    const { data } = await api.put(`/contacts/${id}`, contact);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/contacts/${id}`);
  },
};
