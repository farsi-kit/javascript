import { expect, it } from 'vitest';
import { validateNationalIdChecksum } from '../validateNationalIdChecksum/validateNationalIdChecksum.js';
import { createIranianRoundNationalId } from './createIranianRoundNationalId.js';

it('generates IDs without repeated digits', () => {
  for (let i = 0; i < 200; i++) {
    const id = createIranianRoundNationalId();
    expect(validateNationalIdChecksum(id)).toBe(true);
    expect(new Set(id).size).toBeGreaterThan(1);
  }
});
