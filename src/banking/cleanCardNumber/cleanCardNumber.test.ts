import { expect, it } from 'vitest';
import { cleanCardNumber } from './cleanCardNumber.js';

it('removes every supported separator', () => {
  expect(cleanCardNumber('6037-7016_8909.54 4*3')).toBe('6037701689095443');
  expect(cleanCardNumber('۶۰۳۷-۷۰۱۶')).toBe('۶۰۳۷۷۰۱۶');
});
