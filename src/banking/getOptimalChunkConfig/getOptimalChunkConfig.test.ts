import { expect, it } from 'vitest';
import { getOptimalChunkConfig } from './getOptimalChunkConfig.js';

it.each([
  [0, { chunkSize: 0, overlap: 0, maxChunks: 1 }],
  [999, { chunkSize: 999, overlap: 0, maxChunks: 1 }],
  [1000, { chunkSize: 2000, overlap: 50, maxChunks: 2 }],
  [10_000, { chunkSize: 5000, overlap: 100, maxChunks: 4 }],
  [100_000, { chunkSize: 10_000, overlap: 200, maxChunks: 12 }],
])('chooses settings for %i characters', (length, config) => {
  expect(getOptimalChunkConfig(length)).toEqual(config);
});
