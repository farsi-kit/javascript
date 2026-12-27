import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: false,
  build: {
    lib: {
      entry: ['src/index.ts', 'src/digits/index.ts', 'src/numbers/index.ts', 'src/text/index.ts'],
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
