import { describe, it, expect } from 'vitest';
import invoiceReducer, {
  setFilters,
  clearError,
  setSelectedInvoice,
} from '../../store/invoiceSlice';
import type { Invoice } from '../../types';

const mockInvoice: Invoice = {
  id: 'inv_1',
  invoiceNumber: 'INV-00001',
  customerName: 'Acme Corp',
  amount: 1500,
  status: 'Draft',
  createdAt: 1709769600000,
};

describe('invoiceSlice reducers', () => {
  it('setFilters merges partial filters', () => {
    const state = invoiceReducer(undefined, setFilters({ search: 'acme' }));
    expect(state.filters.search).toBe('acme');
    expect(state.filters.limit).toBe(10);
  });

  it('setFilters resets page to 1 when non-page filter changes', () => {
    const atPage3 = invoiceReducer(undefined, setFilters({ page: 3 }));
    const next = invoiceReducer(atPage3, setFilters({ search: 'new' }));
    expect(next.filters.page).toBe(1);
  });

  it('setFilters preserves explicit page update', () => {
    const next = invoiceReducer(undefined, setFilters({ page: 4 }));
    expect(next.filters.page).toBe(4);
  });

  it('clearError sets error to null', () => {
    const withError = { ...invoiceReducer(undefined, { type: '@@INIT' }), error: 'failed' };
    const next = invoiceReducer(withError, clearError());
    expect(next.error).toBeNull();
  });

  it('setSelectedInvoice stores the invoice', () => {
    const next = invoiceReducer(undefined, setSelectedInvoice(mockInvoice));
    expect(next.selectedInvoice).toEqual(mockInvoice);
  });

  it('setSelectedInvoice clears when null', () => {
    const withSelected = invoiceReducer(undefined, setSelectedInvoice(mockInvoice));
    const next = invoiceReducer(withSelected, setSelectedInvoice(null));
    expect(next.selectedInvoice).toBeNull();
  });
});
