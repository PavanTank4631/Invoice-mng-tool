import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusChip from '../../components/common/StatusChip';

describe('StatusChip', () => {
  it('renders Draft label', () => {
    render(<StatusChip status="Draft" />);
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });

  it('renders Sent label', () => {
    render(<StatusChip status="Sent" />);
    expect(screen.getByText('Sent')).toBeInTheDocument();
  });

  it('renders Paid label', () => {
    render(<StatusChip status="Paid" />);
    expect(screen.getByText('Paid')).toBeInTheDocument();
  });
});
