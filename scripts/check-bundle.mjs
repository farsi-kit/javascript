import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import { build } from 'vite';

const entry = resolve('probe.js');
const root = await import('farsi-kit');
const isFunction = (name) => typeof root[name] === 'function';

// Public functions that each utility calls directly.
const dependencies = {
  autoConvertDigitsToEN: ['digitsArToEn', 'digitsFaToEn'],
  analyzeText: ['isPersian', 'toPersianChars'],
  autoArabicToPersian: ['hasArabic', 'toPersianChars'],
  cleanText: ['digitsEnToFa', 'toPersianChars'],
  createSlug: ['slugify'],
  getTextComplexity: ['analyzeText'],
  getTextKeywords: ['analyzeText'],
  getTextSentiment: ['analyzeText'],
  getTextSummary: ['analyzeText'],
  halfSpace: ['isPersian'],
  hasFarsi: ['hasPersian'],
  isFarsi: ['isPersian'],
  normalizeText: ['digitsEnToFa', 'toPersianChars'],
  slugify: ['digitsEnToFa', 'toPersianChars'],
  slugifySimple: ['slugify'],
  slugifyWithNumbers: ['slugify'],
  addCommas: ['digitsFaToEn', 'isPersian'],
  numberToWords: ['addOrdinalSuffix', 'removeCommas'],
  wordsToNumber: [
    'addCommas',
    'autoArabicToPersian',
    'autoConvertDigitsToEN',
    'digitsEnToAr',
    'digitsEnToFa',
    'removeOrdinalSuffix',
  ],
  moneyWordsToNumber: ['autoArabicToPersian', 'autoConvertDigitsToEN', 'wordsToNumber'],
  rialsWordsToNumber: ['moneyWordsToNumber'],
  tomansWordsToNumber: ['moneyWordsToNumber'],
  isPhoneNumberValid: ['getPhoneNumberPrefix'],
  phoneNumberDetail: ['getPhoneNumberPrefix', 'isPhoneNumberValid'],
  phoneNumberNormalizer: ['isPhoneNumberValid'],
  cardDigits: ['autoConvertDigitsToEN'],
  resolveCardBank: ['cardDigits'],
  isValidCardNumberFormat: ['cleanCardNumber'],
  getShebaInfo: ['isShebaValid'],
  extractCardNumber: [
    'cleanCardNumber',
    'digitsArToEn',
    'digitsFaToEn',
    'extractContext',
    'getBankNameFromCardNumber',
    'getOptimalChunkConfig',
    'isValidCardNumberFormat',
    'quickCardNumberCheck',
    'removeDuplicateCardNumbers',
    'shouldUseFuzzyMatching',
    'sortCardNumbersByPosition',
    'splitTextIntoChunks',
    'verifyCardNumber',
  ],
  createIranianNationalId: ['createIranianNationalIdDetailed'],
  createIranianRoundNationalId: ['createIranianNationalId'],
  validateNationalIdChecksum: ['isValidNationalIdFormat'],
  standardizeFaDateTime: ['autoConvertDigitsToEN'],
  getTimeNow: ['autoConvertDigitsToEN', 'standardizeFaDateTime'],
  timeAgo: ['checkFormatDateTime', 'getTimeNow', 'standardizeFaDateTime'],
  remainingTime: ['digitsEnToFa'],
  findCapitalByProvince: ['toPersianChars'],
  getPlateHandler: ['carHandler', 'motorcycleHandler'],
  getPlateInfo: ['getPlateHandler'],
  getNumberPlateInfo: ['getPlateInfo', 'isPlateValid'],
};

// Collect a utility with everything it calls, including transitive calls.
function closure(name, names = new Set()) {
  if (!names.has(name)) {
    names.add(name);
    for (const dependency of dependencies[name] ?? []) closure(dependency, names);
  }
  return names;
}

async function bundle(specifier, name) {
  const result = await build({
    configFile: false,
    logLevel: 'error',
    plugins: [
      {
        name: 'probe',
        resolveId(id) {
          if (id === entry) return entry;
        },
        load(id) {
          if (id === entry)
            return `import {${name}} from '${specifier}'; globalThis.probe = ${name};`;
        },
      },
    ],
    build: {
      write: false,
      rolldownOptions: { input: entry },
    },
  });
  const chunks = [result]
    .flat()
    .flatMap((output) => output.output)
    .filter((item) => item.type === 'chunk');
  assert.equal(chunks.length, 1);
  const [chunk] = chunks;
  assert.deepEqual(chunk.imports, []);
  const modules = Object.keys(chunk.modules).map((path) => path.replaceAll('\\', '/'));

  const included = Object.keys(root).filter(
    (key) => isFunction(key) && modules.some((path) => path.endsWith(`/${key}.js`)),
  );
  assert.deepEqual(included.sort(), [...closure(name)].sort(), name);
  assert.deepEqual(chunk.dynamicImports, []);
  // Large tables must only reach the functions that read them.
  for (const [suffix, ...owners] of [
    ['/operators.js', 'phoneNumberDetail'],
    ['/banks.js', 'resolveCardBank'],
    ['/numberToWords/constants.js', 'numberToWords'],
    ['/verifyCardNumber/prefixes.js', 'verifyCardNumber', 'extractCardNumber'],
    ['/bankCodes.js', 'getBankNameFromCardNumber', 'extractCardNumber'],
    ['/shebaCodes.js', 'getShebaInfo'],
    ['/verifyIranianNationalId/prefixes.js', 'verifyIranianNationalId'],
    ['/cities.js', 'getPlaceByIranNationalId'],
    ['/irGeoJSON.js', 'findProvinceFromCoordinate'],
    ['/states.js', 'findCapitalByProvince'],
    [
      '/plateDataset.js',
      'carHandler',
      'motorcycleHandler',
      'getPlateHandler',
      'getPlateInfo',
      'getNumberPlateInfo',
    ],
    [
      '/analyzeText/constants.js',
      'analyzeText',
      'getTextSummary',
      'getTextComplexity',
      'getTextSentiment',
      'getTextKeywords',
    ],
  ]) {
    assert.equal(
      modules.some((path) => path.endsWith(suffix)),
      owners.includes(name),
      `${name} / ${suffix}`,
    );
  }
  if (name === 'digitsEnToFa') {
    for (const path of modules)
      assert.doesNotMatch(
        path,
        /\/(banking|phone|numbers|text)\/|\/(digitsArToFa|digitsFaToEn|autoConvertDigitsToEN)\.js$/,
      );
  }
  // Entry points only re-export, and the order of independent modules depends on the entry point.
  const content = modules.filter((path) => !path.endsWith('/index.js')).sort();
  return { code: chunk.code, content };
}
const keys = [];
for (const group of [
  'digits',
  'text',
  'numbers',
  'phone',
  'banking',
  'identity',
  'time',
  'geography',
  'vehicle',
]) {
  const api = await import(`farsi-kit/${group}`);
  for (const [name, fn] of Object.entries(api)) {
    assert.equal(root[name], fn);
    keys.push(name);
    if (!isFunction(name)) continue;
    const { code, content } = await bundle('farsi-kit', name);
    assert.deepEqual(content, (await bundle(`farsi-kit/${group}`, name)).content, name);
    console.log(
      name,
      Buffer.byteLength(code),
      'bytes,',
      gzipSync(code).length,
      'gzip,',
      brotliCompressSync(code).length,
      'brotli',
    );
  }
}
assert.deepEqual(keys.sort(), Object.keys(root).sort());
assert.equal(root.digitsEnToFa(12), '۱۲');
await assert.rejects(import('farsi-kit/_internal/typeGuards'), {
  code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
});
