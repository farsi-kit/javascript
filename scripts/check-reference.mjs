import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkSource } from './check-source.mjs';

const stable = await import('farsi-kit');
const directory = process.argv[2] ?? process.env.KIT_REFERENCE;
assert(directory, 'Usage: pnpm test:reference /path/to/snapshot');
const archive = resolve(directory);
const labels = checkSource(archive);
const base = pathToFileURL(`${resolve(archive, 'src')}/`).href;
registerHooks({
  resolve(s, ctx, next) {
    if (ctx.parentURL?.startsWith(base) && s.startsWith('.')) {
      for (const suffix of ['.ts', '/index.ts']) {
        const url = new URL(s + suffix, ctx.parentURL);
        if (existsSync(url)) return next(url.href, ctx);
      }
    }
    // The snapshot may not have its dependencies installed.
    if (ctx.parentURL?.startsWith(base)) return next(s, { ...ctx, parentURL: import.meta.url });
    return next(s, ctx);
  },
});
const latest = await import(`${base}index.ts`);

const phone = await import(`${base}modules/phoneNumber/utils.ts`);
const { prefixes } = await import('../dist/phone/isPhoneNumberValid/prefixes.js');
assert.deepStrictEqual(prefixes, phone.prefixes, 'Built mobile prefix list and order');

function errorInfo(error) {
  return {
    name: error.name,
    message: error.message,
    subject: error.subject,
    typeError: error instanceof TypeError,
    cause: error.cause instanceof Error ? errorInfo(error.cause) : error.cause,
  };
}
function outcome(fn, args) {
  try {
    const output = fn(...args);
    if (output instanceof Error) return { returned: errorInfo(output) };
    return { value: output };
  } catch (e) {
    return { thrown: errorInfo(e) };
  }
}
const { ArabicContextualForms } = await import(`${base}helpers/contextual-forms.ts`);
let count = 0;
function compare(name, ...args) {
  // Build arguments separately so a function that modifies its input can't affect the other call.
  const copy = args.map((arg) =>
    arg && [Object.prototype, Array.prototype].includes(Object.getPrototypeOf(arg))
      ? structuredClone(arg)
      : arg,
  );
  // Start every reference call without the state that this package no longer keeps.
  ArabicContextualForms.lastIndex = 0;
  const expected = outcome(latest[name], copy);
  const error = expected.returned ?? expected.thrown;
  if (error) {
    error.name = labels.errorName(error.name);
    error.message = labels.message(error.message);
  }
  const actual = outcome(stable[name], args);
  // Closures such as remainingTime().toString are compared through their output.
  for (const { value } of [actual, expected])
    if (value && Object.hasOwn(value, 'toString')) value.toString = value.toString();
  assert.deepStrictEqual(actual, expected, `${name}(${args.map((a) => String(a)).join(', ')})`);
  if (actual.value && typeof actual.value === 'object')
    assert.deepStrictEqual(Object.keys(actual.value), Object.keys(expected.value), name);
  count++;
}
const texts = [
  'a\u200bb\u200dc\ufeffd',
  '',
  '  ',
  '۰۱۲۳۴۵۶۷۸۹',
  '٠١٢٣٤٥٦٧٨٩',
  '0123456789',
  'a 1٢۳4 يكى 12',
  'نیم‌فاصله سَلام!!!',
  '{{عربي}} يك 1234',
  '1,200',
  '1.2',
  '7-2',
  '-۳۰۰۰',
  '+989120000000',
  '۰۹۱۲۰۰۰۰۰۰۰',
  '09٠۲ 123 4567',
  'كليه',
  'آب\u200cها',
  'f\u200b۱۲',
  '۴٬۰۰۰',
  '0465',
  '123400',
  '123.010',
  '001000',
  '۰۱۲3',
  '123,000.00',
];
const nums = [
  0,
  400,
  -1,
  1000,
  1234,
  1001,
  1769543,
  1234567.89,
  Number.MAX_SAFE_INTEGER,
  Number.MAX_SAFE_INTEGER + 1,
];

const inputs = [
  ...texts,
  ...nums,
  null,
  undefined,
  NaN,
  Infinity,
  -Infinity,
  true,
  false,
  {},
  [],
  [1],
  ['09120000000'],
  9120000000,
  '09',
  '1e3',
  '1.5',
  '-۱۲۳۴.۰۰',
  '__PLACEHOLDER__0__ {{ك}}',
  Object.assign(Object('42'), {
    [Symbol.toPrimitive]: (hint) => (hint === 'default' ? '12' : '34'),
  }),
];
const phones = ['isPhoneNumberValid', 'getPhoneNumberPrefix', 'phoneNumberDetail'];
const direct = [
  'verifyCardNumber',
  'digitsEnToFa',
  'digitsFaToEn',
  'digitsArToFa',
  'autoConvertDigitsToEN',
  'normalizeText',
  'toPersianChars',
  'addCommas',
  'numberToWords',
  ...phones,
];
const local = ['cardDigits', 'resolveCardBank', 'bankTitle'];
// Every public value of the reference must be available under the same name.
assert.deepStrictEqual(Object.keys(stable).sort(), [...Object.keys(latest), ...local].sort());
const isFunction = (name) => typeof latest[name] === 'function';
const transferred = Object.keys(latest).filter(isFunction);
for (const name of Object.keys(latest)) {
  if (!isFunction(name)) assert.deepStrictEqual(stable[name], latest[name], name);
}
for (const name of transferred) {
  assert.equal(stable[name].name, latest[name].name, name);
  assert.equal(stable[name].length, latest[name].length, name);
}
for (const input of inputs) {
  for (const name of direct) compare(name, input);
  compare('numberToWords', input, { ordinal: true });
  for (const token of ['0', '+98']) compare('phoneNumberNormalizer', input, token);
}
for (const start of ['0', '+98', '0098', '98', '']) {
  for (let i = 900; i <= 999; i++) {
    const number = `${start + i}0000000`;
    for (const name of phones) compare(name, number);
    for (const token of ['0', '+98']) compare('phoneNumberNormalizer', number, token);
  }
}
for (let i = -1000; i <= 1000; i++) {
  for (const ordinal of [true, false]) {
    compare('numberToWords', i, { ordinal });
    compare('numberToWords', String(i * 1000001), { ordinal });
  }
  compare('addCommas', `${i}.00`);
}
const { iranianBankPrefixes } = await import(`${base}modules/verifyCardNumber/constants.ts`);
for (const prefix of [...iranianBankPrefixes, '170019', '000000']) {
  for (let i = 0; i < 100; i++) {
    compare('verifyCardNumber', `${prefix}00000000${String(i).padStart(2, '0')}`);
  }
}

// Utilities that depend on random numbers, a class or the current time are compared separately.
const separate = new Set(['Bill', 'remainingTime', 'timeAgo', 'getTimeNow']);
const generated = transferred.filter((name) => name.startsWith('createIranian'));
const covered = new Set([...direct, 'phoneNumberNormalizer', ...generated, ...separate]);
const phrases = [
  ...texts,
  'هل هذا نص فارسي؟',
  'علي',
  'علي',
  'می رود و نمی خواهد خانه ها را به هر شکل بزرگ تر از این جا کند.',
  '(آبی تر) ، هم چنین\nهیچ کس',
  'تحلیل سیستم و بررسی داده. خفن! غمگین و ناراحت؟\n\nAPI سرور عالی عالی عالی',
  '«سلام»، Hello World 2024!!',
  '%D8%AF%DB%8C%D8%A7%DA%A9%D9%88%20a%20b',
  '%E0%A4%A',
  'منفی سه هزار و دویست و دوازده',
  'بيست هزار تومن',
  'یک میلیون و پانصد هزار ریال',
  'یگصد و بنجاه هزارمین',
  'سی اُم',
  'خراسان رضوي',
  '1402/6/3 2:7:9',
  '۱۴۰۲/۰۶/۰۳، ۰۲:۰۷:۰۹',
  'IR820540102680020817909002',
  'IR550570022080013447370101',
  '820540102680020817909002',
  '0499370899',
  '10380284790',
  '12ب14547',
  '12145478',
  'کارت 6037-7016-8909-5443 و ۶۲۱۹۸۶۱۰۳۴۵۲۹۰۰۷ و ٦٠٣٧٧٠١٦٨٩٠٩٥٤٤٣',
  'masked 6037-XX16-8909-5443',
];
for (const name of transferred.filter((name) => !covered.has(name))) {
  compare(name);
  for (const input of [...inputs, ...phrases]) compare(name, input);
}
for (const input of ['', 'صفر', 'دو هزار', 'دو  هزار', ' بیست و سه '])
  compare('wordsToNumber', input);
for (const input of ['103802847900', '10380284790abc', '10380284792abc'])
  compare('verifyIranianLegalId', input);
const repeated = `${phrases.join(' ')} `.repeat(150);
const both = [true, false];
for (const phrase of phrases) {
  for (const digits of ['en', 'fa', 'ar', undefined])
    for (const addCommas of both)
      for (const fuzzy of both)
        for (const auto of both)
          compare('wordsToNumber', phrase, {
            digits,
            addCommas,
            fuzzy,
            autoConvertDigitsToEn: auto,
            autoConvertArabicCharsToPersian: auto,
          });
  for (const formal of both)
    for (const to of ['rial', 'toman', undefined]) {
      for (const name of ['rialsWordsToNumber', 'tomansWordsToNumber'])
        compare(name, phrase, { formal, to });
      for (const from of ['rial', 'toman', undefined])
        compare('moneyWordsToNumber', phrase, { formal, from, to, fuzzy: formal });
    }
  for (const separator of ['-', '_', '.', '', ' '])
    for (const flag of both) {
      const options = {
        separator,
        lowercase: flag,
        preserveNumbers: flag,
        maxLength: flag ? 12 : 0,
      };
      compare('slugify', phrase, options);
      compare('createSlug', phrase, separator);
      compare('slugifyWithNumbers', phrase, separator);
      compare('urlFix', phrase, separator);
    }
  compare('isPersian', phrase, true);
  compare('hasPersian', phrase, true);
  compare('getTextKeywords', phrase, 2);
  compare('analyzeText', phrase, { includeStyle: false, wordsPerMinute: 1, keywordLimit: 1 });
}
for (const text of [...phrases, repeated])
  for (const checkValidation of both)
    for (const flag of both)
      for (const maxResults of [undefined, 1, 5])
        compare('extractCardNumber', text, {
          checkValidation,
          detectBankNumber: flag,
          filterValidCardNumbers: flag,
          enableFuzzyMatching: !flag,
          includeContext: flag,
          contextLength: 5,
          optimizeForLargeText: flag,
          maxResults,
        });
assert(repeated.length > 100_000, 'The repeated text must reach the chunked search');
for (let length = 0; length < 200_000; length += 997) compare('getOptimalChunkConfig', length);
for (const overlap of [0, 3])
  for (const maxChunks of [1, 4, 1000])
    compare('splitTextIntoChunks', phrases.join(' '), { chunkSize: 20, overlap, maxChunks });
for (const [start, end, length] of [
  [0, 5, 3],
  [10, 26, undefined],
  [60, 70, 100],
])
  compare('extractContext', phrases.join(' '), start, end, length);
for (const text of ['6037XX', '6037*****', '6037'])
  for (const allowMaskedDigits of both)
    compare('shouldUseFuzzyMatching', text, { ...latest.defaultFuzzyConfig, allowMaskedDigits });
const cards = [9, 2, 5, 2].map((startIndex) => ({ startIndex, pure: `${startIndex}`, base: 'a' }));
compare('removeDuplicateCardNumbers', cards);
compare('sortCardNumbersByPosition', cards);

// Every city prefix, bank code, plate code and province.
for (let i = 0; i < 1000; i++) {
  const code = String(i).padStart(3, '0');
  compare('getPlaceByIranNationalId', `${code}1234567`);
  for (const id of [`${code}1234561`, `${code}7654324`, String(i * 98765)]) {
    for (const checkPrefix of both) compare('verifyIranianNationalId', id, { checkPrefix });
    compare('validateNationalIdChecksum', id);
    compare('verifyIranianLegalId', `${id}${i % 10}`);
  }
  // Calculate the check digits so valid numbers cover every bank code.
  const account = `${code}${'0123456789012345678'}`;
  const check = 98n - (BigInt(`${account}182700`) % 97n);
  const sheba = `IR${String(check).padStart(2, '0')}${account}`;
  assert.equal(stable.isShebaValid(sheba), true, sheba);
  compare('isShebaValid', sheba);
  compare('getShebaInfo', sheba);
  compare('getNumberPlateInfo', `${code}45678`);
}
for (const prefix of [...iranianBankPrefixes, '636214', '000000'])
  compare('getBankNameFromCardNumber', `${prefix}1234567890`);
const { plateDataset } = await import(`${base}modules/numberplate/codes.skip.ts`);
for (const char of [...Object.keys(plateDataset.Category), 'x', undefined])
  for (let code = 0; code < 100; code++) {
    const numbers = `12345${String(code).padStart(2, '0')}`;
    compare('getNumberPlateInfo', { number: numbers, char });
    compare('carHandler', { numbers, char });
    const info = latest.getPlateInfo({ numbers, char });
    compare('isPlateValid', info, numbers);
  }
compare('getPlateInfo', { numbers: '12345678', char: undefined });
compare('motorcycleHandler', { numbers: '12345678', char: undefined });
for (const numbers of ['1234567', '12345678'])
  assert.equal(stable.getPlateHandler({ numbers }).name, latest.getPlateHandler({ numbers }).name);
const { IRAN_STATES } = await import(`${base}modules/findCapitalByProvince/states.ts`);
for (const province of IRAN_STATES.keys()) compare('findCapitalByProvince', province);
for (let longitude = 43; longitude < 64; longitude += 0.5)
  for (let latitude = 24; latitude < 41; latitude += 0.5)
    compare('findProvinceFromCoordinate', { longitude, latitude });

for (const options of [undefined, { preventRepeatedDigits: true }, { maxRetries: 0 }])
  for (let seed = 1; seed <= 200; seed++) {
    const random = () => {
      let state = seed;
      return () => {
        state = (state * 48271) % 2147483647;
        return seed === 1 ? 0.5 : state / 2147483647;
      };
    };
    for (const name of ['createIranianNationalId', 'createIranianNationalIdDetailed']) {
      const [actual, expected] = [stable, latest].map((api) =>
        api[name]({ ...options, randomGenerator: random() }),
      );
      assert.deepStrictEqual(actual, expected, name);
      count++;
    }
  }
assert(latest.verifyIranianNationalId(stable.createIranianRoundNationalId()));

const billResult = (api, params) => {
  const bill = new api.Bill(params);
  const barcode = params.barcode ?? bill.getBarcode();
  return { ...bill.getResult(), ...bill.findByBarcode(barcode), unit: bill.getAmount() };
};
for (const billId of [7748317800142, 9174639504124, 2050327604613, 1117753200140, 12, undefined])
  for (const paymentId of [1770160, 12908197, 1070189, 12070160, 570108, 5, undefined])
    for (const currency of ['rial', 'toman', undefined])
      for (const barcode of ['22343223446130001070189', undefined]) {
        const params = { billId, paymentId, currency, barcode };
        assert.deepStrictEqual(billResult(stable, params), billResult(latest, params));
        count++;
      }

const RealDate = Date;
const now = RealDate.UTC(2023, 8, 6, 9, 38, 20);
RealDate.now = () => now;
for (const step of [1, 1000, 59_000, 3_600_000, 86_400_000, 2_592_000_000, 31_536_000_000])
  for (let i = -12; i <= 12; i++) {
    const date = new Date(now + i * step);
    compare('remainingTime', date);
    for (const zone of ['Asia/Tehran', 'UTC']) {
      compare('getTimeNow', zone, date);
      const text = date.toLocaleString('fa-IR', { timeZone: zone });
      compare('timeAgo', text, new Date(now), zone);
    }
  }
for (const input of inputs) {
  if (typeof input !== 'symbol') compare('remainingTime', input);
  compare('timeAgo', input, new Date(now));
}

console.log(
  count,
  'comparisons against the reference passed for',
  transferred.length,
  'functions.',
);
