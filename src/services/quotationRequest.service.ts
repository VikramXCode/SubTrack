import api from '../lib/api';

export interface QuotationRequestFilters {
  status?: string;
  userId?: number;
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

export interface QuotationStatusUpdateData {
  quotedPrice?: number;
  adminNotes?: string;
}

export const QuotationRequestService = {
  async getAll(filters?: QuotationRequestFilters) {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.userId) params.append('userId', filters.userId.toString());
    
    const response = await api.get(`/quotation-requests?${params.toString()}`);
    return response.data;
  },

  async getById(id: number) {
    const response = await api.get(`/quotation-requests/${id}`);
    return response.data;
  },

  async create(data: QuotationRequestCreateData) {
    const response = await api.post('/quotation-requests', data);
    return response.data;
  },

  async update(id: number, data: QuotationRequestUpdateData) {
    const response = await api.put(`/quotation-requests/${id}`, data);
    return response.data;
  },

  async updateStatus(id: number, status: string, data?: QuotationStatusUpdateData) {
    const response = await api.patch(`/quotation-requests/${id}/status`, { status, ...data });
    return response.data;
  },

  async delete(id: number) {
    const response = await api.delete(`/quotation-requests/${id}`);
    return response.data;
  },
};
