import { expect, it } from 'vitest';
import type { CardBank } from '../resolveCardBank/types.js';
import { bankTitle } from './bankTitle.js';

const bank: CardBank = { bankId: 'blu', title: 'بلوبانک', cardBins: ['62198618', '62198619'] };
it('selects the localized name', () => {
  expect(bankTitle(bank, 'fa')).toBe('بلوبانک');
  expect(bankTitle(bank, 'en')).toBe('Blu');
});
it('uses the original title if a translation is missing', () => {
  expect(bankTitle({ ...bank, bankId: 'other' }, 'en')).toBe(bank.title);
});
