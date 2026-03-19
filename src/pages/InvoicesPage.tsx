import React, { useState, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Pagination,
  Alert,
  Snackbar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import useInvoices from '../hooks/useInvoices';
import usePermissions from '../hooks/usePermissions';
import InvoiceTable from '../components/invoices/InvoiceTable';
import InvoiceFilters from '../components/invoices/InvoiceFilters';
import InvoiceFormDialog from '../components/invoices/InvoiceFormDialog';
import InvoiceDetailDialog from '../components/invoices/InvoiceDetailDialog';
import ConfirmDialog from '../components/common/ConfirmDialog';
import type { Invoice, CreateInvoicePayload, UpdateInvoicePayload, InvoiceStatus } from '../types';

const InvoicesPage: React.FC = () => {
  const permissions = usePermissions();
  const {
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
  } = useInvoices();

  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const totalPages = Math.ceil(totalCount / filters.limit);

  const handleOpenCreate = useCallback(() => {
    setSelectedInvoice(null);
    setFormError(null);
    setFormOpen(true);
  }, []);

  const handleOpenView = useCallback((invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setDetailOpen(true);
  }, []);

  const handleOpenEdit = useCallback((invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setFormError(null);
    setFormOpen(true);
  }, []);

  const handleOpenDelete = useCallback((invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setDeleteOpen(true);
  }, []);

  const handleFormSubmit = useCallback(
    async (data: { customerName: string; amount: number; status?: InvoiceStatus }) => {
      setFormLoading(true);
      setFormError(null);
      try {
        if (selectedInvoice) {
          const payload: UpdateInvoicePayload = {
            customerName: data.customerName,
            amount: data.amount,
          };
          if (data.status) payload.status = data.status;
          await handleUpdateInvoice(selectedInvoice.id, payload);
          setSuccessMessage('Invoice updated successfully');
        } else {
          const payload: CreateInvoicePayload = {
            customerName: data.customerName,
            amount: data.amount,
          };
          await handleCreateInvoice(payload);
          setSuccessMessage('Invoice created successfully');
        }
        setFormOpen(false);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'An error occurred. Please try again.';
        setFormError(message);
      } finally {
        setFormLoading(false);
      }
    },
    [selectedInvoice, handleCreateInvoice, handleUpdateInvoice],
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedInvoice) return;
    setDeleteLoading(true);
    try {
      await handleDeleteInvoice(selectedInvoice.id);
      setDeleteOpen(false);
      setSuccessMessage('Invoice deleted successfully');
    } catch {
      setDeleteOpen(false);
    } finally {
      setDeleteLoading(false);
    }
  }, [selectedInvoice, handleDeleteInvoice]);

  return (
    <Box>
      {/* Page header */}
      <Box
        display="flex"
        alignItems={{ sm: 'center' }}
        justifyContent="space-between"
        flexDirection={{ xs: 'column', sm: 'row' }}
        gap={2}
        mb={3.5}
      >
        <Box>
          <Typography variant="h4" fontWeight={800} letterSpacing="-0.03em" color="#1a1a2e">
            Invoices
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {totalCount} invoice{totalCount !== 1 ? 's' : ''} total
          </Typography>
        </Box>
        {permissions.canCreate && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenCreate}
            sx={{ backgroundColor: '#1a1a2e', '&:hover': { backgroundColor: '#16213e' } }}
          >
            New Invoice
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        {/* Filters */}
        <Box
          px={3}
          py={2.5}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          borderBottom="1px solid #f3f4f6"
          flexWrap="wrap"
          gap={2}
        >
          <InvoiceFilters filters={filters} onChange={handleFilterChange} />
        </Box>

        {/* Table */}
        <CardContent sx={{ p: 0 }}>
          <InvoiceTable
            invoices={items}
            isLoading={isLoading}
            permissions={permissions}
            onView={handleOpenView}
            onEdit={handleOpenEdit}
            onDelete={handleOpenDelete}
          />
        </CardContent>

        {/* Pagination */}
        {totalPages > 1 && (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            py={2.5}
            borderTop="1px solid #f3f4f6"
          >
            <Pagination
              count={totalPages}
              page={filters.page}
              onChange={handlePageChange}
              shape="rounded"
              color="primary"
              sx={{
                '& .MuiPaginationItem-root': {
                  fontWeight: 600,
                  '&.Mui-selected': {
                    backgroundColor: '#1a1a2e',
                    color: '#fff',
                    '&:hover': { backgroundColor: '#16213e' },
                  },
                },
              }}
            />
          </Box>
        )}
      </Card>

      {/* Detail dialog */}
      <InvoiceDetailDialog
        open={detailOpen}
        invoice={selectedInvoice}
        onClose={() => setDetailOpen(false)}
      />

      {/* Create / Edit dialog */}
      <InvoiceFormDialog
        open={formOpen}
        invoice={selectedInvoice}
        isLoading={formLoading}
        error={formError}
        canEditStatus={permissions.canUpdate}
        onSubmit={handleFormSubmit}
        onClose={() => setFormOpen(false)}
      />

      {/* Delete confirm */}
      <ConfirmDialog
        open={deleteOpen}
        title="Delete Invoice"
        message={`Are you sure you want to delete ${selectedInvoice?.invoiceNumber ?? 'this invoice'}? This action cannot be undone.`}
        confirmLabel="Delete"
        isLoading={deleteLoading}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
        severity="error"
      />

      {/* Success snackbar */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" onClose={() => setSuccessMessage(null)} sx={{ minWidth: 280 }}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default InvoicesPage;
