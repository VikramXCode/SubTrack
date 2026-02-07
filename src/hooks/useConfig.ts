import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  recurringPlanService,
  taxService,
  discountService,
  paymentTermService,
  quotationTemplateService,
  attributeService,
} from '@/services/config.service';
import type {
  RecurringPlan, Tax, Discount, PaymentTerm,
  QuotationTemplate, Attribute, AttributeValue,
} from '@/types';
import { toast } from 'sonner';

// === Recurring Plans ===
export function useRecurringPlans() {
  return useQuery({ queryKey: ['recurringPlans'], queryFn: recurringPlanService.getAll });
}
export function useCreateRecurringPlan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<RecurringPlan>) => recurringPlanService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['recurringPlans'] }); toast.success('Plan created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdateRecurringPlan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<RecurringPlan> }) => recurringPlanService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['recurringPlans'] }); toast.success('Plan updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteRecurringPlan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => recurringPlanService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['recurringPlans'] }); toast.success('Plan deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

// === Taxes ===
export function useTaxes() {
  return useQuery({ queryKey: ['taxes'], queryFn: taxService.getAll });
}
export function useCreateTax() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Tax>) => taxService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['taxes'] }); toast.success('Tax created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdateTax() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Tax> }) => taxService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['taxes'] }); toast.success('Tax updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteTax() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => taxService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['taxes'] }); toast.success('Tax deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

// === Discounts ===
export function useDiscounts() {
  return useQuery({ queryKey: ['discounts'], queryFn: discountService.getAll });
}
export function useCreateDiscount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Discount>) => discountService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['discounts'] }); toast.success('Discount created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdateDiscount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Discount> }) => discountService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['discounts'] }); toast.success('Discount updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteDiscount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => discountService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['discounts'] }); toast.success('Discount deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

// === Payment Terms ===
export function usePaymentTerms() {
  return useQuery({ queryKey: ['paymentTerms'], queryFn: paymentTermService.getAll });
}
export function useCreatePaymentTerm() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<PaymentTerm>) => paymentTermService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['paymentTerms'] }); toast.success('Payment term created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdatePaymentTerm() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<PaymentTerm> }) => paymentTermService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['paymentTerms'] }); toast.success('Payment term updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeletePaymentTerm() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => paymentTermService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['paymentTerms'] }); toast.success('Payment term deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

// === Quotation Templates ===
export function useQuotationTemplates() {
  return useQuery({ queryKey: ['quotationTemplates'], queryFn: quotationTemplateService.getAll });
}
export function useCreateQuotationTemplate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<QuotationTemplate>) => quotationTemplateService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['quotationTemplates'] }); toast.success('Template created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdateQuotationTemplate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<QuotationTemplate> }) => quotationTemplateService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['quotationTemplates'] }); toast.success('Template updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteQuotationTemplate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => quotationTemplateService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['quotationTemplates'] }); toast.success('Template deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

// === Attributes ===
export function useAttributes() {
  return useQuery({ queryKey: ['attributes'], queryFn: attributeService.getAll });
}
export function useCreateAttribute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Attribute>) => attributeService.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['attributes'] }); toast.success('Attribute created'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useUpdateAttribute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Attribute> }) => attributeService.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['attributes'] }); toast.success('Attribute updated'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteAttribute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => attributeService.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['attributes'] }); toast.success('Attribute deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useAddAttributeValue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ attrId, data }: { attrId: number; data: Partial<AttributeValue> }) =>
      attributeService.addValue(attrId, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['attributes'] }); toast.success('Value added'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
export function useDeleteAttributeValue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ attrId, valueId }: { attrId: number; valueId: number }) =>
      attributeService.deleteValue(attrId, valueId),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['attributes'] }); toast.success('Value deleted'); },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}
