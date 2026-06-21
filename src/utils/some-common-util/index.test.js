import { describe, it, expect } from 'vitest';
import { formatDate } from './index';

describe('formatDate', () => {
  it('should format a date', () => {
    expect(formatDate('2024-01-01')).toBeDefined();
  });
});
