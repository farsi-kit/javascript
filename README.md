# Farsi Kit

[![npm version](https://img.shields.io/npm/v/farsi-kit?style=flat&color=cb3837&label=npm)](https://www.npmjs.com/package/farsi-kit)
[![Check library](https://github.com/farsi-kit/javascript/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/farsi-kit/javascript/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-2563eb)](https://github.com/farsi-kit/javascript/blob/main/LICENSE)

Farsi Kit is a JavaScript and TypeScript toolkit for Persian-language apps. Convert digits, spell out prices, normalize text and work with Iranian phone numbers, bank details, IDs and plates. Each ES module ships with TypeScript declarations.

[**مستندات فارسی و محیط آزمایش**](https://farsi-kit-docs.vercel.app/) · [Installation](https://farsi-kit-docs.vercel.app/setup) · [npm](https://www.npmjs.com/package/farsi-kit) · [Changelog](https://github.com/farsi-kit/javascript/blob/main/CHANGELOG.md)

## Install

```sh
npm install farsi-kit
```

With pnpm, use `pnpm add farsi-kit`.

## Quick start

A checkout form might receive a price with both Persian and Arabic-Indic digits. Normalize the digits before grouping them or spelling out the amount.

```ts
import { addCommas, autoConvertDigitsToEN, digitsEnToFa, numberToWords } from 'farsi-kit';

const amount = autoConvertDigitsToEN('۱۲٥۰۰'); // '12500'
const display = digitsEnToFa(addCommas(amount)); // '۱۲,۵۰۰'
const words = numberToWords(amount); // 'دوازده هزار و پانصد'
```

All 80 utilities are available as named imports from `farsi-kit`. The subpaths expose the same functions by category.

| Import path                         | Use it for                                                                     | راهنما                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------- |
| [`farsi-kit/digits`](#digits)       | Seven converters for Persian, Arabic-Indic and Latin digits                    | [ارقام](https://farsi-kit-docs.vercel.app/digits)       |
| [`farsi-kit/numbers`](#numbers)     | Nine utilities for separators, number words, ordinals and currency             | [عددها](https://farsi-kit-docs.vercel.app/numbers)      |
| [`farsi-kit/text`](#text)           | Normalize letters, handle half-spaces, create slugs and analyze Persian text   | [متن](https://farsi-kit-docs.vercel.app/text)           |
| [`farsi-kit/phone`](#phone)         | Check Iranian mobile numbers and look up their original operator prefixes      | [موبایل](https://farsi-kit-docs.vercel.app/phone)       |
| [`farsi-kit/banking`](#banking)     | Format card input, identify banks and check card, Sheba and bill data          | [کارت و شبا](https://farsi-kit-docs.vercel.app/banking) |
| [`farsi-kit/identity`](#identity)   | Check national ID format, check digits and issuing locations                   | [کد ملی](https://farsi-kit-docs.vercel.app/identity)    |
| [`farsi-kit/time`](#time)           | Standardize Jalali date strings and display relative times                     | [تاریخ و زمان](https://farsi-kit-docs.vercel.app/time)  |
| [`farsi-kit/geography`](#geography) | Look up provincial capitals and find the province containing a point           | [استان‌ها](https://farsi-kit-docs.vercel.app/geography)  |
| [`farsi-kit/vehicle`](#vehicle)     | Parse Iranian car and motorcycle plates and look up their registration details | [پلاک](https://farsi-kit-docs.vercel.app/vehicle)        |

## Digits

A directional converter changes only the digits of its source alphabet. For example, `digitsFaToEn` leaves the Arabic-Indic digit `٥` intact. Use `autoConvertDigitsToEN` when a field may contain both Persian and Arabic-Indic digits.

| Function                | Input      | Output     | What changes             |
| ----------------------- | ---------- | ---------- | ------------------------ |
| `digitsEnToFa`          | `'004-56'` | `'۰۰۴-۵۶'` | Latin to Persian         |
| `digitsEnToAr`          | `456`      | `'٤٥٦'`    | Latin to Arabic-Indic    |
| `digitsFaToEn`          | `'۴٥6'`    | `'4٥6'`    | Persian to Latin         |
| `digitsFaToAr`          | `'۴۵۶'`    | `'٤٥٦'`    | Persian to Arabic-Indic  |
| `digitsArToEn`          | `'٤٥٦'`    | `'456'`    | Arabic-Indic to Latin    |
| `digitsArToFa`          | `'٤٥٦'`    | `'۴۵۶'`    | Arabic-Indic to Persian  |
| `autoConvertDigitsToEN` | `'۴٥6'`    | `'456'`    | Both digit sets to Latin |

Pass a string to keep leading zeros in codes and identifiers. The two `digitsEn` functions also accept numbers. The other five take strings.

```ts
import { autoConvertDigitsToEN, digitsEnToFa } from 'farsi-kit/digits';
import type { DigitsConverter } from 'farsi-kit/digits';

const displayCode: DigitsConverter = (value) => digitsEnToFa(autoConvertDigitsToEN(value));

displayCode('ID-۰٤5'); // 'ID-۰۴۵'
```

For untyped form data, check that the value is a string first. The six directional converters throw a `TypeError` on `null` or `undefined`. The automatic converter passes falsy values through unchanged, including numeric zero.

## Numbers

### Format and parse separators

```ts
import { addCommas, removeCommas } from 'farsi-kit/numbers';

addCommas('-12345.60'); // '-12,345.60'
removeCommas('-12,345.60'); // -12345.6
addCommas('invalid'); // ''
```

`addCommas` returns text and preserves trailing decimal zeros in string input. `removeCommas` strips ASCII commas and converts the result to a JavaScript number. Invalid numeric text can produce `NaN`.

### Spell integers and ordinals

```ts
import { addOrdinalSuffix, numberToWords, removeOrdinalSuffix } from 'farsi-kit/numbers';
import type { NumberToWordsOptions } from 'farsi-kit/numbers';

const options: NumberToWordsOptions = { ordinal: true };

numberToWords('1,003', options); // 'یک هزار و سوم'
addOrdinalSuffix('بیست و سه'); // 'بیست و سوم'
removeOrdinalSuffix('بیست و سوم'); // 'بیست و سه'
numberToWords(''); // 'صفر'
numberToWords('1.5') instanceof TypeError; // true
```

`numberToWords` accepts safe integers and numeric strings. It **returns a TypeError object** for a fraction or an out-of-range value. Check `typeof result === 'string'` before displaying it. Check blank fields separately if an empty string should stay blank.

### Read Persian number words

```ts
import { wordsToNumber } from 'farsi-kit/numbers';

wordsToNumber('منفی سه هزار'); // -3000
wordsToNumber('دوازده هزار و پانصد', { digits: 'fa', addCommas: true }); // '۱۲,۵۰۰'
wordsToNumber(''); // ''
wordsToNumber('صفر'); // 0
```

With the default options, an empty string returns `''`. For a value from a form, check that the result is a finite number before doing arithmetic. Repeated spaces can produce `NaN`, and the parser can skip unknown words.

```ts
import { wordsToNumber } from 'farsi-kit/numbers';

function parseQuantity(input: string) {
  const value = wordsToNumber(input);
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

parseQuantity('دو هزار'); // 2000
parseQuantity('دو  هزار'); // undefined
parseQuantity(''); // undefined
```

Use `digits: 'fa'`, `digits: 'ar'` or `addCommas: true` to get formatted text. The optional `fuzzy` setting uses `fastest-levenshtein` to match misspelled words.

### Rials and tomans

By default, the parser interprets amounts below 1,000 as spoken shorthand and multiplies them by 1,000. **Use `formal: true` for literal amounts** such as invoice values. Currency conversion happens after this step.

```ts
import { moneyWordsToNumber, rialsWordsToNumber, tomansWordsToNumber } from 'farsi-kit/numbers';

moneyWordsToNumber('صد تومن'); // 100000
moneyWordsToNumber('صد تومان', { formal: true }); // 100
moneyWordsToNumber('صد تومان', { formal: true, to: 'rial' }); // 1000
rialsWordsToNumber('پنج هزار', { formal: true, to: 'toman' }); // 500
tomansWordsToNumber('دوازده هزار و پانصد', { formal: true, to: 'rial' }); // 125000
```

`moneyWordsToNumber` detects the currency from the text unless you supply `from`. The two currency-specific functions set the source unit for you. Omit `to` to keep that unit.

## Text

Use `toPersianChars` for display text that should keep its half-spaces. Use `normalizeText` on a copy for search. It removes joiners and diacritics, collapses spaces and converts Latin digits to Persian.

```ts
import { hasArabic, normalizeText, slugify, toPersianChars } from 'farsi-kit/text';

hasArabic('كتاب'); // true
toPersianChars('مي‌روم'); // 'می‌روم'
normalizeText('سلام   دنيا 12'); // 'سلام دنیا ۱۲'
slugify('سلام دنیا'); // 'سلام-دنیا'
```

For longer documents, `analyzeText` returns statistics, language detection, keywords and a summary. Import a single helper such as `getTextKeywords` when you only need one result.

## Phone

Normalize digits before checking a mobile number. Keep the leading zero by storing the input as a string.

```ts
import { autoConvertDigitsToEN } from 'farsi-kit/digits';
import {
  getPhoneNumberPrefix,
  isPhoneNumberValid,
  phoneNumberDetail,
  phoneNumberNormalizer,
} from 'farsi-kit/phone';

const mobile = autoConvertDigitsToEN('۰۹۱۲-۰۰۰-۰۰۰۰').replace(/[\s-]/g, '');
getPhoneNumberPrefix(mobile); // '912'
isPhoneNumberValid(mobile); // true
phoneNumberNormalizer(mobile, '+98'); // '+989120000000'
phoneNumberDetail(mobile)?.operator; // 'همراه اول'
```

`phoneNumberNormalizer('09', '+98')` throws. Validate first or handle the exception in your application's `catch` block. The prefix identifies the original allocation. A ported number may use another carrier.

## Banking

For a card form, normalize partial input before trying an issuer lookup. An eight-digit prefix takes priority over a six-digit match.

```ts
import { bankTitle, cardDigits, resolveCardBank, verifyCardNumber } from 'farsi-kit/banking';

const prefix = cardDigits('۶۲١۹-۸۶ ۱۸'); // '62198618'
const bank = resolveCardBank(prefix);
const title = bank ? bankTitle(bank, 'fa') : ''; // 'بلوبانک'
verifyCardNumber(prefix) === true; // false
```

A partial number can suggest an issuer before a full number is available. The display catalog and the validator's historical allowlist differ. A checksum cannot confirm ownership or account status.

For Iranian IBANs, use `isShebaValid` and `getShebaInfo`. This module also includes `Bill` and the `extractCardNumber` helpers. Keep real payment details out of logs.

## Identity

A national ID can have the correct length and still fail its checksum. Keep it as a string so leading zeros survive.

```ts
import { isValidNationalIdFormat, verifyIranianNationalId } from 'farsi-kit/identity';

isValidNationalIdFormat('1234567890'); // true
verifyIranianNationalId('1234567890'); // false
```

For legal entities, check for exactly eleven ASCII digits before calling `verifyIranianLegalId`. The function checks only the first eleven characters. These local checks do not establish that an ID was issued.

## Time

Standardize a localized date string before checking its format. The format check only checks the shape of the text. It cannot tell whether a date exists in the calendar.

```ts
import { checkFormatDateTime, standardizeFaDateTime } from 'farsi-kit/time';

const stamp = standardizeFaDateTime('۱۴۰۲/۶/۳, ۲:۷:۹'); // '1402/06/03 02:07:09'
checkFormatDateTime(stamp); // true
checkFormatDateTime('1402/06/03'); // false
```

Use `getTimeNow` for a localized timestamp, `timeAgo` for elapsed time and `remainingTime` for a countdown.

## Geography

Pass a province name for a capital lookup. For a coordinate, use decimal degrees and name the latitude and longitude explicitly.

```ts
import { findCapitalByProvince, findProvinceFromCoordinate } from 'farsi-kit/geography';

findCapitalByProvince('خراسان رضوي'); // 'مشهد'
findProvinceFromCoordinate({ latitude: 35.6892, longitude: 51.389 }).fa; // 'تهران'
```

Both functions throw when no match is found. Handle unknown provinces and out-of-bounds coordinates in a `catch` block. Only the coordinate lookup requires the bundled province boundaries.

## Vehicle

Convert the digits to ASCII before parsing a plate. A car plate has seven digits and a letter. A motorcycle plate has eight digits.

```ts
import { autoConvertDigitsToEN } from 'farsi-kit/digits';
import { getNumberPlateInfo } from 'farsi-kit/vehicle';

const plate = getNumberPlateInfo(autoConvertDigitsToEN('۱۲ب۱۴۵۴۷'));
plate.isValid; // true
plate.info.type; // 'Car'
```

An unsupported number of digits can throw. Handle that error before displaying the result. For a fully entered plate, inspect `isValid` as well as the parsed details.

## AI assistants

For usage notes and input edge cases, point your coding assistant to `node_modules/farsi-kit/skills/farsi-kit/SKILL.md`. Installing the package leaves assistant settings unchanged. See the [Persian AI guide](https://farsi-kit-docs.vercel.app/agents) or use the [documentation index](https://farsi-kit-docs.vercel.app/llms.txt).

## Types and license

Use `import type` for types such as `DigitsConverter`, `WordsToNumberOptions` and `OperatorModel`. The package root and the corresponding subpaths expose the same types. See the [import guide](https://farsi-kit-docs.vercel.app/setup) for examples.

Farsi Kit adapts utilities from Persian Tools under the MIT license. The card input and issuer display helpers come from [Muchat](https://mu.chat).
[GitHub](https://github.com/farsi-kit/javascript) · [License](https://github.com/farsi-kit/javascript/blob/main/LICENSE) · [Credits](https://github.com/farsi-kit/javascript/blob/main/NOTICE.md)
