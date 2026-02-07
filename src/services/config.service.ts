import api from '@/lib/api';
import type {
  RecurringPlan, Tax, Discount, PaymentTerm,
  QuotationTemplate, Attribute, AttributeValue,
} from '@/types';

// Generic CRUD factory
function createCrudService<T>(basePath: string) {
  return {
    getAll: async (): Promise<T[]> => {
      const { data } = await api.get(basePath);
      return data;
    },
    getById: async (id: number): Promise<T> => {
      const { data } = await api.get(`${basePath}/${id}`);
      return data;
    },
    create: async (item: Partial<T>): Promise<T> => {
      const { data } = await api.post(basePath, item);
      return data;
    },
    update: async (id: number, item: Partial<T>): Promise<T> => {
      const { data } = await api.put(`${basePath}/${id}`, item);
      return data;
    },
    delete: async (id: number): Promise<void> => {
      await api.delete(`${basePath}/${id}`);
    },
  };
}

export const recurringPlanService = createCrudService<RecurringPlan>('/recurring-plans');
export const taxService = createCrudService<Tax>('/taxes');
export const discountService = createCrudService<Discount>('/discounts');
export const paymentTermService = createCrudService<PaymentTerm>('/payment-terms');
export const quotationTemplateService = createCrudService<QuotationTemplate>('/quotation-templates');
export const attributeService = {
  ...createCrudService<Attribute>('/attributes'),
  addValue: async (attrId: number, value: Partial<AttributeValue>): Promise<AttributeValue> => {
    const { data } = await api.post(`/attributes/${attrId}/values`, value);
    return data;
  },
  deleteValue: async (attrId: number, valueId: number): Promise<void> => {
    await api.delete(`/attributes/${attrId}/values/${valueId}`);
  },
};
