import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import {
  fetchInvoices,
  createInvoiceThunk,
  updateInvoiceThunk,
  deleteInvoiceThunk,
  setFilters,
} from '../store/invoiceSlice';
import type { CreateInvoicePayload, InvoiceFilters, UpdateInvoicePayload } from '../types';

const useInvoices = () => {
  const dispatch = useAppDispatch();
  const { items, totalCount, isLoading, error, filters } = useAppSelector(
    (state) => state.invoices,
  );

  const loadInvoices = useCallback(() => {
    dispatch(fetchInvoices(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  const handleCreateInvoice = useCallback(
    async (payload: CreateInvoicePayload) => {
      await dispatch(createInvoiceThunk(payload)).unwrap();
      dispatch(fetchInvoices(filters));
    },
    [dispatch, filters],
  );

  const handleUpdateInvoice = useCallback(
    async (id: string, payload: UpdateInvoicePayload) => {
      await dispatch(updateInvoiceThunk({ id, payload })).unwrap();
    },
    [dispatch],
  );

  const handleDeleteInvoice = useCallback(
    async (id: string) => {
      await dispatch(deleteInvoiceThunk(id)).unwrap();
    },
    [dispatch],
  );

  const handleFilterChange = useCallback(
    (newFilters: Partial<InvoiceFilters>) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch],
  );

  const handlePageChange = useCallback(
    (_: React.ChangeEvent<unknown>, page: number) => {
      dispatch(setFilters({ page }));
    },
    [dispatch],
  );

  return {
    items,
    totalCount,
    isLoading,
    error,
    filters,
    handleCreateInvoice,
    handleUpdateInvoice,
    handleDeleteInvoice,
    handleFilterChange,
    handlePageChange,
    loadInvoices,
  };
};

export default useInvoices;
