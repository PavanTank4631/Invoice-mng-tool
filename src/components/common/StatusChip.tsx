import React from 'react';
import { Chip } from '@mui/material';
import type { InvoiceStatus } from '../../types';

interface StatusChipProps {
  status: InvoiceStatus;
}

const STATUS_CONFIG: Record<
  InvoiceStatus,
  { label: string; backgroundColor: string; color: string }
> = {
  Draft: { label: 'Draft', backgroundColor: '#f3f4f6', color: '#374151' },
  Sent: { label: 'Sent', backgroundColor: '#dbeafe', color: '#1d4ed8' },
  Paid: { label: 'Paid', backgroundColor: '#d1fae5', color: '#065f46' },
};

const StatusChip: React.FC<StatusChipProps> = ({ status }) => {
  const config = STATUS_CONFIG[status];
  return (
    <Chip
      label={config.label}
      size="small"
      sx={{
        backgroundColor: config.backgroundColor,
        color: config.color,
        fontWeight: 600,
        fontSize: '0.72rem',
        height: 24,
      }}
    />
  );
};

export default StatusChip;
