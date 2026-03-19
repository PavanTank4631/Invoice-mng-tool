import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import * as invoicesApi from '../api/invoices';
import type {
  Invoice,
  InvoiceFilters,
  CreateInvoicePayload,
  UpdateInvoicePayload,
} from '../types';

interface InvoiceState {
  items: Invoice[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
  filters: InvoiceFilters;
  selectedInvoice: Invoice | null;
}

const initialState: InvoiceState = {
  items: [],
  totalCount: 0,
  isLoading: false,
  error: null,
  filters: {
    search: '',
    status: '',
    page: 1,
    limit: 10,
  },
  selectedInvoice: null,
};

export const fetchInvoices = createAsyncThunk(
  'invoices/fetchAll',
  async (filters: InvoiceFilters) => {
    const data = await invoicesApi.getInvoices(filters);
    return data;
  },
);

export const fetchInvoiceById = createAsyncThunk('invoices/fetchOne', async (id: string) => {
  const data = await invoicesApi.getInvoiceById(id);
  return data;
});

export const createInvoiceThunk = createAsyncThunk(
  'invoices/create',
  async (payload: CreateInvoicePayload) => {
    const data = await invoicesApi.createInvoice(payload);
    return data;
  },
);

export const updateInvoiceThunk = createAsyncThunk(
  'invoices/update',
  async ({ id, payload }: { id: string; payload: UpdateInvoicePayload }) => {
    const data = await invoicesApi.updateInvoice(id, payload);
    return data;
  },
);

export const deleteInvoiceThunk = createAsyncThunk('invoices/delete', async (id: string) => {
  await invoicesApi.deleteInvoice(id);
  return id;
});

const invoiceSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<InvoiceFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
      if (!('page' in action.payload)) {
        state.filters.page = 1;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    setSelectedInvoice: (state, action: PayloadAction<Invoice | null>) => {
      state.selectedInvoice = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Failed to fetch invoices';
      })
      .addCase(fetchInvoiceById.fulfilled, (state, action) => {
        state.selectedInvoice = action.payload;
      })
      .addCase(createInvoiceThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.totalCount += 1;
      })
      .addCase(updateInvoiceThunk.fulfilled, (state, action) => {
        const idx = state.items.findIndex((inv) => inv.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.selectedInvoice?.id === action.payload.id) {
          state.selectedInvoice = action.payload;
        }
      })
      .addCase(deleteInvoiceThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((inv) => inv.id !== action.payload);
        state.totalCount -= 1;
      });
  },
});

export const { setFilters, clearError, setSelectedInvoice } = invoiceSlice.actions;
export default invoiceSlice.reducer;
