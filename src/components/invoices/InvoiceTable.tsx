import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
  Typography,
  Tooltip,
  Skeleton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import type { Invoice, Permission } from '../../types';
import StatusChip from '../common/StatusChip';
import { formatCurrency, formatDate } from '../../utils/formatters';
import EmptyState from '../common/EmptyState';

interface InvoiceTableProps {
  invoices: Invoice[];
  isLoading: boolean;
  permissions: Permission;
  onView: (invoice: Invoice) => void;
  onEdit: (invoice: Invoice) => void;
  onDelete: (invoice: Invoice) => void;
}

const SKELETON_ROWS = 5;

const InvoiceTable: React.FC<InvoiceTableProps> = ({
  invoices,
  isLoading,
  permissions,
  onView,
  onEdit,
  onDelete,
}) => {
  if (!isLoading && invoices.length === 0) {
    return <EmptyState />;
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Invoice #</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading
            ? Array.from({ length: SKELETON_ROWS }).map((_, i) => (
                // eslint-disable-next-line react/no-array-index-key
                <TableRow key={i}>
                  {[1, 2, 3, 4, 5, 6].map((c) => (
                    <TableCell key={c}>
                      <Skeleton variant="text" width={c === 1 ? 80 : '80%'} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : invoices.map((invoice) => (
                <TableRow
                  key={invoice.id}
                  sx={{ cursor: 'pointer' }}
                  onClick={() => onView(invoice)}
                >
                  <TableCell>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      fontFamily='"DM Mono", monospace'
                      sx={{ color: '#1a1a2e', fontSize: '0.8rem' }}
                    >
                      {invoice.invoiceNumber}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={500}>
                      {invoice.customerName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} sx={{ color: '#1a1a2e' }}>
                      {formatCurrency(invoice.amount)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <StatusChip status={invoice.status} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(invoice.createdAt)}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Box
                      display="flex"
                      justifyContent="flex-end"
                      gap={0.5}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Tooltip title="View details">
                        <IconButton
                          size="small"
                          onClick={() => onView(invoice)}
                          sx={{
                            color: '#6b7280',
                            '&:hover': { color: '#1a1a2e', backgroundColor: '#f3f4f6' },
                          }}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      {permissions.canUpdate && (
                        <Tooltip title="Edit invoice">
                          <IconButton
                            size="small"
                            onClick={() => onEdit(invoice)}
                            sx={{
                              color: '#6b7280',
                              '&:hover': { color: '#1a1a2e', backgroundColor: '#f3f4f6' },
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {permissions.canDelete && (
                        <Tooltip title="Delete invoice">
                          <IconButton
                            size="small"
                            onClick={() => onDelete(invoice)}
                            sx={{
                              color: '#6b7280',
                              '&:hover': { color: '#ef4444', backgroundColor: '#fee2e2' },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default InvoiceTable;
