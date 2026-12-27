import { expect, it } from 'vitest';
import { validateNationalIdChecksum } from '../validateNationalIdChecksum/validateNationalIdChecksum.js';
import { createIranianNationalIdDetailed } from './createIranianNationalIdDetailed.js';

it('describes the first result by default', () => {
  expect(createIranianNationalIdDetailed({ randomGenerator: () => 0.5 })).toEqual({
    nationalId: '5555555555',
    digits: Array(10).fill(5),
    checkDigit: 5,
    attempts: 1,
    hasRepeatedDigits: true,
  });
});

it('retries repeated digits', () => {
  let calls = 0;
  const randomGenerator = () => (calls++ < 9 ? 0.5 : (calls % 10) / 10);
  const result = createIranianNationalIdDetailed({ preventRepeatedDigits: true, randomGenerator });
  expect(result).toMatchObject({ attempts: 2, hasRepeatedDigits: false });
  expect(validateNationalIdChecksum(result.nationalId)).toBe(true);
});

it('returns repeated digits after the last retry', () => {
  const result = createIranianNationalIdDetailed({
    preventRepeatedDigits: true,
    maxRetries: 3,
    randomGenerator: () => 0.5,
  });
  expect(result).toMatchObject({ nationalId: '5555555555', attempts: 3, hasRepeatedDigits: true });
});
