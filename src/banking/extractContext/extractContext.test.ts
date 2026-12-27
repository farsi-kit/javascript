import { expect, it } from 'vitest';
import { extractContext } from './extractContext.js';

it('returns text on both sides within the source', () => {
  expect(extractContext('abcdef', 2, 4, 1)).toEqual({ before: 'b', after: 'e', full: 'bcde' });
  expect(extractContext('abcdef', 2, 4)).toEqual({ before: 'ab', after: 'ef', full: 'abcdef' });
});
