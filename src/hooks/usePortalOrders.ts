import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portalOrderService } from '@/services/portalOrder.service';
import { toast } from 'sonner';

export function usePortalOrders() {
  return useQuery({
    queryKey: ['portalOrders'],
    queryFn: portalOrderService.getAll,
  });
}

export function usePortalOrder(id: number | undefined) {
  return useQuery({
    queryKey: ['portalOrders', id],
    queryFn: () => portalOrderService.getById(id!),
    enabled: !!id,
  });
}

export function useRenewPortalOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => portalOrderService.renew(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['portalOrders'] });
      toast.success('Subscription renewed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to renew'),
  });
}

export function useClosePortalOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => portalOrderService.close(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['portalOrders'] });
      toast.success('Subscription cancelled');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to cancel'),
  });
}
