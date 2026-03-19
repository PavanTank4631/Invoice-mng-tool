import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PaidIcon from '@mui/icons-material/Paid';
import PendingIcon from '@mui/icons-material/Pending';
import DraftsIcon from '@mui/icons-material/Drafts';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchInvoices } from '../store/invoiceSlice';
import { formatCurrency } from '../utils/formatters';
import StatusChip from '../components/common/StatusChip';
import { formatDate } from '../utils/formatters';

const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  bg: string;
}> = ({ title, value, icon, color, bg }) => (
  <Card>
    <CardContent sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary" fontWeight={500} mb={1}>
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={800} sx={{ color: '#1a1a2e', letterSpacing: '-0.03em' }}>
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2.5,
            backgroundColor: bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color,
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, isLoading, error } = useAppSelector((state) => state.invoices);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchInvoices({ search: '', status: '', page: 1, limit: 100 }));
  }, [dispatch]);

  const totalAmount = items.reduce((acc, inv) => acc + inv.amount, 0);
  const paidAmount = items.filter((i) => i.status === 'Paid').reduce((acc, i) => acc + i.amount, 0);
  const draftCount = items.filter((i) => i.status === 'Draft').length;
  const sentCount = items.filter((i) => i.status === 'Sent').length;

  const recentInvoices = [...items]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

  return (
    <Box>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" fontWeight={800} letterSpacing="-0.03em" color="#1a1a2e">
          Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Welcome back,{' '}
          <Box component="span" fontWeight={600}>
            {user?.email}
          </Box>{' '}
          <Chip
            label={user?.role}
            size="small"
            sx={{ ml: 0.5, height: 20, fontSize: '0.7rem', fontWeight: 700 }}
          />
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* Stats */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard
                title="Total Invoices"
                value={items.length}
                icon={<ReceiptLongIcon />}
                color="#1a1a2e"
                bg="#f3f4f6"
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard
                title="Total Value"
                value={formatCurrency(totalAmount)}
                icon={<PaidIcon />}
                color="#10b981"
                bg="#d1fae5"
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard
                title="Paid Revenue"
                value={formatCurrency(paidAmount)}
                icon={<PaidIcon />}
                color="#3b82f6"
                bg="#dbeafe"
              />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard
                title="Pending (Sent)"
                value={sentCount}
                icon={<PendingIcon />}
                color="#f59e0b"
                bg="#fef3c7"
              />
            </Grid>
          </Grid>

          {/* Status breakdown */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent sx={{ p: 0 }}>
                  <Box px={3} py={2.5} borderBottom="1px solid #f3f4f6">
                    <Typography variant="subtitle1" fontWeight={700}>
                      Recent Invoices
                    </Typography>
                  </Box>
                  {recentInvoices.length === 0 ? (
                    <Box py={6} display="flex" justifyContent="center">
                      <Typography color="text.secondary" variant="body2">
                        No invoices yet
                      </Typography>
                    </Box>
                  ) : (
                    recentInvoices.map((inv) => (
                      <Box
                        key={inv.id}
                        px={3}
                        py={2}
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        borderBottom="1px solid #f9fafb"
                        sx={{ '&:last-child': { borderBottom: 'none' } }}
                      >
                        <Box>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            fontFamily='"DM Mono", monospace'
                            fontSize="0.78rem"
                            color="#6b7280"
                          >
                            {inv.invoiceNumber}
                          </Typography>
                          <Typography variant="body2" fontWeight={600} color="#1a1a2e">
                            {inv.customerName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(inv.createdAt)}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={2}>
                          <Typography variant="body2" fontWeight={700} color="#1a1a2e">
                            {formatCurrency(inv.amount)}
                          </Typography>
                          <StatusChip status={inv.status} />
                        </Box>
                      </Box>
                    ))
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 0 }}>
                  <Box px={3} py={2.5} borderBottom="1px solid #f3f4f6">
                    <Typography variant="subtitle1" fontWeight={700}>
                      By Status
                    </Typography>
                  </Box>
                  {[
                    { label: 'Draft', count: draftCount, icon: <DraftsIcon fontSize="small" />, color: '#6b7280', bg: '#f3f4f6' },
                    { label: 'Sent', count: sentCount, icon: <PendingIcon fontSize="small" />, color: '#1d4ed8', bg: '#dbeafe' },
                    { label: 'Paid', count: items.filter((i) => i.status === 'Paid').length, icon: <PaidIcon fontSize="small" />, color: '#065f46', bg: '#d1fae5' },
                  ].map((item) => (
                    <Box
                      key={item.label}
                      px={3}
                      py={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      borderBottom="1px solid #f9fafb"
                      sx={{ '&:last-child': { borderBottom: 'none' } }}
                    >
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1.5,
                            backgroundColor: item.bg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: item.color,
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Typography variant="body2" fontWeight={500}>
                          {item.label}
                        </Typography>
                      </Box>
                      <Typography variant="h6" fontWeight={800} color="#1a1a2e">
                        {item.count}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default DashboardPage;
