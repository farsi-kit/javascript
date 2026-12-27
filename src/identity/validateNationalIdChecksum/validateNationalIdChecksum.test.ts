import { expect, it } from 'vitest';
import { validateNationalIdChecksum } from './validateNationalIdChecksum.js';

it.each([
  ['0499370899', true],
  ['7400076205', true],
  ['1111111111', true],
  ['1234567890', false],
  ['499370899', false],
])('checks %s', (id, valid) => {
  expect(validateNationalIdChecksum(id)).toBe(valid);
});
