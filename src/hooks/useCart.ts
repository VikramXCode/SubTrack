import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '@/services/cart.service';
import { toast } from 'sonner';

export function useCartQuery(enabled: boolean = true) {
  return useQuery({
    queryKey: ['cart'],
    queryFn: cartService.get,
    enabled,
    retry: false,
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item: { productId: number; variantId?: number; recurringPlanId?: number; quantity: number }) =>
      cartService.addItem(item),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to add to cart'),
  });
}

export function useUpdateCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: number; quantity: number }) =>
      cartService.updateItem(itemId, { quantity }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to update cart'),
  });
}

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (itemId: number) => cartService.removeItem(itemId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Item removed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to remove item'),
  });
}

export function useApplyCartDiscount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => cartService.applyDiscount(code),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Discount applied');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Invalid discount code'),
  });
}

export function useRemoveCartDiscount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => cartService.removeDiscount(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Discount removed');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed'),
  });
}

export function useCheckout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => cartService.checkout(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] });
      qc.invalidateQueries({ queryKey: ['portalOrders'] });
      toast.success('Order placed successfully!');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Checkout failed'),
  });
}
