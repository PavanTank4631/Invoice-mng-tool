import type { UserRole, Permission, InvoiceStatus, StatusTransition } from '../types';

export const getRolePermissions = (role: UserRole): Permission => {
  switch (role) {
    case 'Admin':
      return { canCreate: true, canUpdate: true, canDelete: true, canRead: true };
    case 'Accountant':
      return { canCreate: true, canUpdate: true, canDelete: false, canRead: true };
    case 'Viewer':
      return { canCreate: false, canUpdate: false, canDelete: false, canRead: true };
    default:
      return { canCreate: false, canUpdate: false, canDelete: false, canRead: false };
  }
};

export const STATUS_TRANSITIONS: StatusTransition = {
  Draft: 'Sent',
  Sent: 'Paid',
};

export const getNextStatus = (current: InvoiceStatus): InvoiceStatus | undefined =>
  STATUS_TRANSITIONS[current];

export const canTransitionStatus = (from: InvoiceStatus, to: InvoiceStatus): boolean => {
  return STATUS_TRANSITIONS[from] === to;
};

export const STATUS_LABELS: Record<InvoiceStatus, string> = {
  Draft: 'Draft',
  Sent: 'Sent',
  Paid: 'Paid',
};

export const STATUS_ORDER: Record<InvoiceStatus, number> = {
  Draft: 0,
  Sent: 1,
  Paid: 2,
};
