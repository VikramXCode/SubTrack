import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { invoiceService } from '@/services/invoice.service';
import { toast } from 'sonner';

export function useInvoice(id: number | undefined) {
  return useQuery({
    queryKey: ['invoices', id],
    queryFn: () => invoiceService.getById(id!),
    enabled: !!id,
  });
}

export function useConfirmInvoice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => invoiceService.confirm(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ['invoices', id] });
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Invoice confirmed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to confirm invoice'),
  });
}

export function useCancelInvoice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => invoiceService.cancel(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ['invoices', id] });
      toast.success('Invoice cancelled');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to cancel invoice'),
  });
}

export function useResetInvoiceToDraft() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => invoiceService.resetToDraft(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ['invoices', id] });
      toast.success('Invoice reset to draft');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to reset invoice'),
  });
}

export function usePayInvoice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, paymentMethod }: { id: number; paymentMethod?: string }) =>
      invoiceService.pay(id, paymentMethod ? { paymentMethod } : undefined),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['invoices', id] });
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Payment registered');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to register payment'),
  });
}
