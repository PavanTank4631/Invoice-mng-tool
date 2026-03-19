import { describe, it, expect } from 'vitest';
import {
  getRolePermissions,
  getNextStatus,
  canTransitionStatus,
} from '../../utils/permissions';

describe('getRolePermissions', () => {
  it('gives Admin full access', () => {
    const p = getRolePermissions('Admin');
    expect(p.canCreate).toBe(true);
    expect(p.canRead).toBe(true);
    expect(p.canUpdate).toBe(true);
    expect(p.canDelete).toBe(true);
  });

  it('gives Accountant create/read/update but not delete', () => {
    const p = getRolePermissions('Accountant');
    expect(p.canCreate).toBe(true);
    expect(p.canRead).toBe(true);
    expect(p.canUpdate).toBe(true);
    expect(p.canDelete).toBe(false);
  });

  it('gives Viewer read only', () => {
    const p = getRolePermissions('Viewer');
    expect(p.canCreate).toBe(false);
    expect(p.canRead).toBe(true);
    expect(p.canUpdate).toBe(false);
    expect(p.canDelete).toBe(false);
  });
});

describe('getNextStatus', () => {
  it('Draft advances to Sent', () => {
    expect(getNextStatus('Draft')).toBe('Sent');
  });

  it('Sent advances to Paid', () => {
    expect(getNextStatus('Sent')).toBe('Paid');
  });

  it('Paid has no next status', () => {
    expect(getNextStatus('Paid')).toBeUndefined();
  });
});

describe('canTransitionStatus', () => {
  it('allows Draft to Sent', () => {
    expect(canTransitionStatus('Draft', 'Sent')).toBe(true);
  });

  it('allows Sent to Paid', () => {
    expect(canTransitionStatus('Sent', 'Paid')).toBe(true);
  });

  it('disallows skipping steps', () => {
    expect(canTransitionStatus('Draft', 'Paid')).toBe(false);
  });

  it('disallows going backwards', () => {
    expect(canTransitionStatus('Paid', 'Sent')).toBe(false);
    expect(canTransitionStatus('Sent', 'Draft')).toBe(false);
  });
});
