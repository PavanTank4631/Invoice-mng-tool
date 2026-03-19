import axiosInstance from './axiosInstance';
import type {
  CreateInvoicePayload,
  Invoice,
  InvoiceFilters,
  InvoiceListResponse,
  UpdateInvoicePayload,
} from '../types';

export const getInvoices = async (filters: InvoiceFilters): Promise<InvoiceListResponse> => {
  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.search) params.search = filters.search;
  if (filters.status) params.status = filters.status;

  const { data } = await axiosInstance.get<InvoiceListResponse>('/api/invoices', { params });
  return data;
};

export const getInvoiceById = async (id: string): Promise<Invoice> => {
  const { data } = await axiosInstance.get<Invoice>(`/api/invoices/${id}`);
  return data;
};

export const createInvoice = async (payload: CreateInvoicePayload): Promise<Invoice> => {
  const { data } = await axiosInstance.post<Invoice>('/api/invoices', payload);
  return data;
};

export const updateInvoice = async (
  id: string,
  payload: UpdateInvoicePayload,
): Promise<Invoice> => {
  const { data } = await axiosInstance.patch<Invoice>(`/api/invoices/${id}`, payload);
  return data;
};

export const deleteInvoice = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/api/invoices/${id}`);
};
