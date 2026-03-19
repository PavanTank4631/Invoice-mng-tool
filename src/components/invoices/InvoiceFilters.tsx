import React, { useCallback } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import type { InvoiceFilters as IFilters, InvoiceStatus } from '../../types';

interface InvoiceFiltersProps {
  filters: IFilters;
  onChange: (filters: Partial<IFilters>) => void;
}

const STATUS_OPTIONS: Array<{ value: InvoiceStatus | ''; label: string }> = [
  { value: '', label: 'All Statuses' },
  { value: 'Draft', label: 'Draft' },
  { value: 'Sent', label: 'Sent' },
  { value: 'Paid', label: 'Paid' },
];

const InvoiceFilters: React.FC<InvoiceFiltersProps> = ({ filters, onChange }) => {
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ search: e.target.value, page: 1 });
    },
    [onChange],
  );

  const handleStatusChange = useCallback(
    (e: React.ChangeEvent<{ value: unknown }>) => {
      onChange({ status: e.target.value as InvoiceStatus | '', page: 1 });
    },
    [onChange],
  );

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <TextField
        placeholder="Search by customer name…"
        value={filters.search}
        onChange={handleSearchChange}
        size="small"
        sx={{ minWidth: 260, flex: 1 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" sx={{ color: '#9ca3af' }} />
            </InputAdornment>
          ),
        }}
      />
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel>Status</InputLabel>
        <Select
          value={filters.status}
          label="Status"
          onChange={handleStatusChange as never}
        >
          {STATUS_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default InvoiceFilters;
