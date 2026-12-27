import { expect, it } from 'vitest';
import { banks } from './banks.js';
import { resolveCardBank } from './resolveCardBank.js';

it.each([
  ['۶۲۱۹-۸۶', 'saman'],
  ['6219861', 'saman'],
  ['62198618', 'blu'],
  ['62198619', 'blu'],
  ['62198617', 'saman'],
  ['63621418', 'ayandeh_hamrah_card'],
  ['636214', 'ayandeh'],
])('uses the longest known prefix for %s', (input, id) => {
  expect(resolveCardBank(input)?.bankId).toBe(id);
});
it.each(['', '62198', '000000', '603799x', '1'.repeat(17)])(
  'rejects unknown or malformed input %s',
  (input) => {
    expect(resolveCardBank(input)).toBeNull();
  },
);
it('resolves every prefix once and only once', () => {
  const seen = new Set<string>();
  for (const bank of banks) {
    for (const prefix of bank.cardBins) {
      expect(prefix).toMatch(/^\d{6}(\d\d)?$/);
      expect(seen.has(prefix)).toBe(false);
      seen.add(prefix);
      expect(resolveCardBank(prefix)?.bankId).toBe(bank.bankId);
    }
  }
  expect(seen.size).toBe(54);
});
