import { expect, it } from 'vitest';
import { sortCardNumbersByPosition } from './sortCardNumbersByPosition.js';

it('sorts the input array in place', () => {
  const cards = [{ startIndex: 9 }, { startIndex: 2 }];
  expect(sortCardNumbersByPosition(cards)).toBe(cards);
  expect(cards).toEqual([{ startIndex: 2 }, { startIndex: 9 }]);
});
