import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath } from 'vite';
import { prefixes } from './src/phone/isPhoneNumberValid/prefixes.js';

const prefixModule = normalizePath(
  fileURLToPath(new URL('./src/phone/isPhoneNumberValid/prefixes.ts', import.meta.url)),
);

export default defineConfig({
  publicDir: false,
  plugins: [
    {
      name: 'inline-mobile-prefixes',
      apply: 'build',
      // Evaluate the reference list once so validation alone doesn't ship operator metadata.
      load(id) {
        if (normalizePath(id) === prefixModule)
          return `export const prefixes = ${JSON.stringify(prefixes)};`;
      },
    },
  ],
  build: {
    lib: {
      entry: [
        'src/index.ts',
        'src/digits/index.ts',
        'src/numbers/index.ts',
        'src/text/index.ts',
        'src/phone/index.ts',
        'src/banking/index.ts',
        'src/identity/index.ts',
        'src/time/index.ts',
        'src/geography/index.ts',
        'src/vehicle/index.ts',
      ],
      formats: ['es'],
    },
    minify: false,
    rolldownOptions: {
      external: ['fastest-levenshtein'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
