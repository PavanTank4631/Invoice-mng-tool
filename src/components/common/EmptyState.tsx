import React from 'react';
import { Box, Typography } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No invoices found',
  description = 'There are no invoices matching your current filters.',
  action,
}) => (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    py={10}
    gap={2}
  >
    <Box
      sx={{
        width: 72,
        height: 72,
        borderRadius: '50%',
        backgroundColor: '#f3f4f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ReceiptLongIcon sx={{ color: '#9ca3af', fontSize: 36 }} />
    </Box>
    <Typography variant="h6" fontWeight={600} color="text.primary">
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary" textAlign="center" maxWidth={320}>
      {description}
    </Typography>
    {action && <Box mt={1}>{action}</Box>}
  </Box>
);

export default EmptyState;
