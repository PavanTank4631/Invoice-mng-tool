import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate } from '../../utils/formatters';

describe('formatCurrency', () => {
  it('formats a number as USD currency', () => {
    expect(formatCurrency(1500)).toBe('$1,500.00');
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCurrency(99.99)).toBe('$99.99');
  });
});

describe('formatDate', () => {
  it('returns a readable date string for a valid timestamp', () => {
    const ts = new Date('2024-03-15').getTime();
    const result = formatDate(ts);
    expect(result).toMatch(/Mar/);
    expect(result).toMatch(/2024/);
  });

  it('returns a dash for missing or invalid timestamps', () => {
    expect(formatDate(0)).toBe('—');
    expect(formatDate(NaN)).toBe('—');
  });
});
