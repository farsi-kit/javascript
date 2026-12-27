import { expect, it } from 'vitest';
import { splitTextIntoChunks } from './splitTextIntoChunks.js';

it('overlaps chunks and stops at the limit', () => {
  const config = { chunkSize: 4, overlap: 1, maxChunks: 5 };
  expect(splitTextIntoChunks('abcdefghij', config)).toEqual(['abcd', 'defg', 'ghij']);
  expect(splitTextIntoChunks('abcdefghij', { ...config, maxChunks: 2 })).toEqual(['abcd', 'defg']);
  expect(splitTextIntoChunks('', config)).toEqual([]);
});
