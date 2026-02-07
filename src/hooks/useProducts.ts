import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import type { CreateProductData } from '@/types';
import { toast } from 'sonner';

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });
}

export function useProduct(id: number | undefined) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => productService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProductData) => productService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product created');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to create product'),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateProductData> }) =>
      productService.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product updated');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to update product'),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product deleted');
    },
    onError: (e: any) => {
      const status = e.response?.status;
      if (status === 500) {
        toast.error('Cannot delete product - it is used in subscriptions or orders. Use Archive instead.');
      } else if (status === 404) {
        toast.error('Product not found - may have been deleted already');
      } else {
        toast.error(e.response?.data?.error || 'Failed to delete product');
      }
    },
  });
}

export function useArchiveProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productService.archive(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product archived');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to archive product'),
  });
}
