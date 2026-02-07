import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { contactService } from '@/services/contact.service';
import type { CreateContactData } from '@/types';
import { toast } from 'sonner';

export function useContacts() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: contactService.getAll,
  });
}

export function useContact(id: number | undefined) {
  return useQuery({
    queryKey: ['contacts', id],
    queryFn: () => contactService.getById(id!),
    enabled: !!id,
  });
}

export function useCreateContact() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateContactData) => contactService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('Contact created');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to create contact'),
  });
}

export function useUpdateContact() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateContactData> }) =>
      contactService.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('Contact updated');
    },
    onError: (e: any) => toast.error(e.response?.data?.error || 'Failed to update contact'),
  });
}

export function useDeleteContact() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => contactService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contacts'] });
      toast.success('Contact deleted');
    },
    onError: (e: any) => {
      const status = e.response?.status;
      if (status === 500) {
        toast.error('Cannot delete contact - it is used in subscriptions. Delete related subscriptions first.');
      } else if (status === 404) {
        toast.error('Contact not found - may have been deleted already');
      } else {
        toast.error(e.response?.data?.error || 'Failed to delete contact');
      }
    },
  });
}
