import { expect, it } from 'vitest';
import { validateNationalIdChecksum } from '../validateNationalIdChecksum/validateNationalIdChecksum.js';
import { createIranianNationalId } from './createIranianNationalId.js';

it('generates IDs with a correct check digit', () => {
  for (let i = 0; i < 200; i++)
    expect(validateNationalIdChecksum(createIranianNationalId())).toBe(true);
  expect(createIranianNationalId({ randomGenerator: () => 0.5 })).toBe('5555555555');
});
