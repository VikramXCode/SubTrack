import { useState, useEffect, useCallback } from 'react';
import { QuotationRequestService } from '../services/quotationRequest.service';
import { useAuth } from '../context/AuthContext';
import { toast } from './use-toast';

export interface QuotationRequest {
  id: number;
  userId: number;
  contactId?: number;
  status: 'pending' | 'quoted' | 'accepted' | 'rejected' | 'negotiating';
  productId: number;
  quantity: number;
  requestedPrice?: number;
  quotedPrice?: number;
  notes?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  product?: {
    id: number;
    name: string;
    basePrice: number;
  };
  contact?: {
    id: number;
    name: string;
  };
}

export interface QuotationRequestCreateData {
  contactId?: number;
  productId: number;
  quantity: number;
  requestedPrice?: number;
  notes?: string;
}

export interface QuotationRequestUpdateData {
  contactId?: number;
  quantity?: number;
  requestedPrice?: number;
  quotedPrice?: number;
  notes?: string;
  adminNotes?: string;
}

export function useQuotationRequests() {
  const { user } = useAuth();
  const [quotationRequests, setQuotationRequests] = useState<QuotationRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuotationRequests = useCallback(async (filters?: { status?: string; userId?: number }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await QuotationRequestService.getAll(filters);
      setQuotationRequests(data);
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to fetch quotation requests';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, []);

  const getQuotationRequestById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await QuotationRequestService.getById(id);
      return data;
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to fetch quotation request';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createQuotationRequest = useCallback(async (data: QuotationRequestCreateData) => {
    setLoading(true);
    setError(null);
    try {
      const newRequest = await QuotationRequestService.create(data);
      setQuotationRequests(prev => [newRequest, ...prev]);
      toast({ title: 'Success', description: 'Quotation request submitted successfully' });
      return newRequest;
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to create quotation request';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateQuotationRequest = useCallback(async (id: number, data: QuotationRequestUpdateData) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await QuotationRequestService.update(id, data);
      setQuotationRequests(prev => prev.map(req => req.id === id ? updated : req));
      toast({ title: 'Success', description: 'Quotation request updated successfully' });
      return updated;
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to update quotation request';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateQuotationStatus = useCallback(async (
    id: number, 
    status: QuotationRequest['status'],
    data?: { quotedPrice?: number; adminNotes?: string }
  ) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await QuotationRequestService.updateStatus(id, status, data);
      setQuotationRequests(prev => prev.map(req => req.id === id ? updated : req));
      toast({ title: 'Success', description: `Status updated to ${status}` });
      return updated;
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to update status';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteQuotationRequest = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await QuotationRequestService.delete(id);
      setQuotationRequests(prev => prev.filter(req => req.id !== id));
      toast({ title: 'Success', description: 'Quotation request deleted successfully' });
    } catch (err: any) {
      const message = err.response?.data?.error || 'Failed to delete quotation request';
      setError(message);
      toast({ title: 'Error', description: message, variant: 'destructive' });
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchQuotationRequests();
    }
  }, [user, fetchQuotationRequests]);

  return {
    quotationRequests,
    loading,
    error,
    fetchQuotationRequests,
    getQuotationRequestById,
    createQuotationRequest,
    updateQuotationRequest,
    updateQuotationStatus,
    deleteQuotationRequest,
  };
}
