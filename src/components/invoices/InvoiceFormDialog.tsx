import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  CircularProgress,
  Alert,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import type { Invoice, InvoiceStatus } from '../../types';
import { getNextStatus } from '../../utils/permissions';

interface InvoiceFormDialogProps {
  open: boolean;
  invoice?: Invoice | null;
  isLoading?: boolean;
  error?: string | null;
  canEditStatus?: boolean;
  onSubmit: (data: { customerName: string; amount: number; status?: InvoiceStatus }) => void;
  onClose: () => void;
}

interface FormValues {
  customerName: string;
  amount: number;
  status: InvoiceStatus;
}

const STATUS_OPTIONS: InvoiceStatus[] = ['Draft', 'Sent', 'Paid'];

const InvoiceFormDialog: React.FC<InvoiceFormDialogProps> = ({
  open,
  invoice,
  isLoading = false,
  error,
  canEditStatus = false,
  onSubmit,
  onClose,
}) => {
  const isEditing = !!invoice;
  const nextStatus = invoice ? getNextStatus(invoice.status) : undefined;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      customerName: '',
      amount: 0,
      status: 'Draft',
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        customerName: invoice?.customerName ?? '',
        amount: invoice?.amount ?? 0,
        status: invoice?.status ?? 'Draft',
      });
    }
  }, [open, invoice, reset]);

  const handleFormSubmit = (values: FormValues) => {
    if (isEditing) {
      onSubmit({ customerName: values.customerName, amount: values.amount, status: values.status });
    } else {
      onSubmit({ customerName: values.customerName, amount: values.amount });
    }
  };

  const availableStatuses = invoice
    ? STATUS_OPTIONS.filter((s) => {
        if (s === invoice.status) return true;
        if (s === nextStatus) return true;
        return false;
      })
    : ['Draft' as InvoiceStatus];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" fontWeight={700}>
          {isEditing ? 'Edit Invoice' : 'Create Invoice'}
        </Typography>
        {isEditing && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {invoice?.invoiceNumber}
          </Typography>
        )}
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2.5}>
            {error && <Alert severity="error">{error}</Alert>}

            <Controller
              name="customerName"
              control={control}
              rules={{ required: 'Customer name is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Customer Name"
                  fullWidth
                  error={!!errors.customerName}
                  helperText={errors.customerName?.message}
                  autoFocus
                />
              )}
            />

            <Controller
              name="amount"
              control={control}
              rules={{
                required: 'Amount is required',
                min: { value: 0.01, message: 'Amount must be greater than 0' },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Amount"
                  type="number"
                  fullWidth
                  error={!!errors.amount}
                  helperText={errors.amount?.message}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    inputProps: { min: 0.01, step: 0.01 },
                  }}
                />
              )}
            />

            {isEditing && canEditStatus && (
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select {...field} label="Status">
                      {availableStatuses.map((s) => (
                        <MenuItem key={s} value={s}>
                          {s}
                          {s === nextStatus && ' (advance)'}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button onClick={onClose} disabled={isLoading} color="inherit" variant="outlined">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            sx={{ backgroundColor: '#1a1a2e', '&:hover': { backgroundColor: '#16213e' } }}
            startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {isLoading ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Invoice'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default InvoiceFormDialog;
