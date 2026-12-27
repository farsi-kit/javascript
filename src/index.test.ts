import { expect, it } from 'vitest';
import * as api from './index.js';

it('exposes only named exports at the package root', () => {
  expect(Object.keys(api)).not.toContain('default');
});
