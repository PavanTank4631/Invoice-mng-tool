import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Divider,
  Grid,
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import type { Invoice } from '../../types';
import StatusChip from '../common/StatusChip';
import { formatCurrency, formatDateFull } from '../../utils/formatters';

interface InvoiceDetailDialogProps {
  open: boolean;
  invoice: Invoice | null;
  onClose: () => void;
}

const Field: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <Box>
    <Typography
      variant="caption"
      fontWeight={600}
      sx={{ color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}
    >
      {label}
    </Typography>
    <Box mt={0.5}>{typeof value === 'string' ? (
      <Typography variant="body1" fontWeight={500} color="#1a1a2e">
        {value}
      </Typography>
    ) : value}</Box>
  </Box>
);

const InvoiceDetailDialog: React.FC<InvoiceDetailDialogProps> = ({ open, invoice, onClose }) => {
  if (!invoice) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 0 }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              backgroundColor: '#f3f4f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ReceiptLongIcon sx={{ color: '#6b7280', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700} color="#1a1a2e">
              Invoice Details
            </Typography>
            <Typography
              variant="caption"
              fontFamily='"DM Mono", monospace'
              sx={{ color: '#9ca3af', fontSize: '0.75rem' }}
            >
              {invoice.invoiceNumber}
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Field label="Customer Name" value={invoice.customerName} />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Field
              label="Amount"
              value={
                <Typography variant="h5" fontWeight={800} color="#1a1a2e" letterSpacing="-0.02em">
                  {formatCurrency(invoice.amount)}
                </Typography>
              }
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Field
              label="Status"
              value={<StatusChip status={invoice.status} />}
            />
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ borderColor: '#f3f4f6' }} />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Field
              label="Invoice ID"
              value={
                <Typography
                  variant="body2"
                  fontFamily='"DM Mono", monospace'
                  sx={{ color: '#6b7280', fontSize: '0.8rem', wordBreak: 'break-all' }}
                >
                  {invoice.id}
                </Typography>
              }
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Field label="Created" value={formatDateFull(invoice.createdAt)} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{ backgroundColor: '#1a1a2e', '&:hover': { backgroundColor: '#16213e' } }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default InvoiceDetailDialog;
