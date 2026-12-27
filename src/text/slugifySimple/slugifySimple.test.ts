import { expect, it } from 'vitest';
import { slugifySimple } from './slugifySimple.js';

it('uses hyphens and lower case', () => {
  expect(slugifySimple('سلام دنیا')).toBe('سلام-دنیا');
  expect(slugifySimple(' Hello   World ')).toBe('hello-world');
});
