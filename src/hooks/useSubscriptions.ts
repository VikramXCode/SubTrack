import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionService } from '@/services/subscription.service';
import type { CreateSubscriptionData, UpsellData } from '@/types';
import { toast } from 'sonner';

export function useSubscriptions() {
  return useQuery({
    queryKey: ['subscriptions'],
    queryFn: subscriptionService.getAll,
  });
}

export function useSubscription(id: number | undefined) {
  return useQuery({
    queryKey: ['subscriptions', id],
    queryFn: () => subscriptionService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSubscriptionData) => subscriptionService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription created');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to create subscription'),
  });
}

export function useUpdateSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateSubscriptionData> }) =>
      subscriptionService.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription updated');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to update subscription'),
  });
}

export function useSendSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.send(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Quotation sent');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to send'),
  });
}

export function useConfirmSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.confirm(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription confirmed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to confirm'),
  });
}

export function useCreateInvoiceFromSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.createInvoice(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      qc.invalidateQueries({ queryKey: ['invoices'] });
      toast.success('Invoice created');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to create invoice'),
  });
}

export function useRenewSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.renew(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription renewed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to renew'),
  });
}

export function useUpsellSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpsellData }) =>
      subscriptionService.upsell(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Upsell completed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to upsell'),
  });
}

export function useCancelSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.cancel(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription cancelled');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to cancel'),
  });
}

export function useCloseSubscription() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => subscriptionService.close(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Subscription closed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to close'),
  });
}

export function useSubscriptionHistory(id: number | undefined) {
  return useQuery({
    queryKey: ['subscriptions', id, 'history'],
    queryFn: () => subscriptionService.getHistory(id!),
    enabled: !!id,
  });
}
