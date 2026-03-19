import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePassword,
  validateAmount,
  validateCustomerName,
} from '../../utils/validation';

describe('validateEmail', () => {
  it('returns error when empty', () => {
    expect(validateEmail('')).toBe('Email is required');
  });

  it('returns error for invalid format', () => {
    expect(validateEmail('notanemail')).toBe('Please enter a valid email address');
    expect(validateEmail('missing@')).toBe('Please enter a valid email address');
  });

  it('returns undefined for valid email', () => {
    expect(validateEmail('user@example.com')).toBeUndefined();
  });
});

describe('validatePassword', () => {
  it('returns error when empty', () => {
    expect(validatePassword('')).toBe('Password is required');
  });

  it('returns error when shorter than 8 characters', () => {
    expect(validatePassword('short')).toBe('Password must be at least 8 characters');
  });

  it('returns undefined for valid password', () => {
    expect(validatePassword('password123')).toBeUndefined();
  });
});

describe('validateAmount', () => {
  it('returns error when empty', () => {
    expect(validateAmount('')).toBe('Amount is required');
  });

  it('returns error for zero or negative', () => {
    expect(validateAmount(0)).toBe('Amount must be a positive number');
    expect(validateAmount(-1)).toBe('Amount must be a positive number');
  });

  it('returns undefined for valid amount', () => {
    expect(validateAmount(100)).toBeUndefined();
    expect(validateAmount(0.01)).toBeUndefined();
  });
});

describe('validateCustomerName', () => {
  it('returns error when empty or whitespace', () => {
    expect(validateCustomerName('')).toBe('Customer name is required');
    expect(validateCustomerName('   ')).toBe('Customer name is required');
  });

  it('returns undefined for valid name', () => {
    expect(validateCustomerName('Acme Corp')).toBeUndefined();
  });
});
