export type UserRole = 'Admin' | 'Accountant' | 'Viewer';

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid';

export interface Permission {
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canRead: boolean;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  permissions: string[];
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  status: InvoiceStatus;
  createdAt: number;
}

export interface InvoiceListResponse {
  items: Invoice[];
  totalCount: number;
  page: number;
  limit: number;
}

export interface InvoiceFilters {
  search: string;
  status: InvoiceStatus | '';
  page: number;
  limit: number;
}

export interface CreateInvoicePayload {
  customerName: string;
  amount: number;
}

export interface UpdateInvoicePayload {
  customerName?: string;
  amount?: number;
  status?: InvoiceStatus;
}

export interface SignupPayload {
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type StatusTransition = {
  [K in InvoiceStatus]?: InvoiceStatus;
};
