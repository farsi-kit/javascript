import { expect, it } from 'vitest';
import { defaultFuzzyConfig } from '../extractCardNumber/constants.js';
import { shouldUseFuzzyMatching } from './shouldUseFuzzyMatching.js';

it('checks the setting and the number of masked digits', () => {
  expect(shouldUseFuzzyMatching('6037XX', defaultFuzzyConfig)).toBe(true);
  expect(shouldUseFuzzyMatching('6037****', defaultFuzzyConfig)).toBe(true);
  expect(shouldUseFuzzyMatching('6037#####', defaultFuzzyConfig)).toBe(false);
  expect(shouldUseFuzzyMatching('6037', defaultFuzzyConfig)).toBe(false);
  expect(
    shouldUseFuzzyMatching('6037XX', { ...defaultFuzzyConfig, allowMaskedDigits: false }),
  ).toBe(false);
});
