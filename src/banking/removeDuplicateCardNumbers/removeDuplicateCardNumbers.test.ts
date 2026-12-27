import { expect, it } from 'vitest';
import { removeDuplicateCardNumbers } from './removeDuplicateCardNumbers.js';

it('keeps the first exact duplicate and other formats', () => {
  const cards = [
    { pure: '1', base: '1', index: 1 },
    { pure: '1', base: '۱', index: 2 },
    { pure: '1', base: '1', index: 3 },
  ];
  expect(removeDuplicateCardNumbers(cards).map((card) => card.index)).toEqual([1, 2]);
  expect(cards).toHaveLength(3);
});
