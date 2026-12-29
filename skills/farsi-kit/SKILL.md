---

name: farsi-kit
description: Use the installed farsi-kit package in JavaScript or TypeScript to normalize Persian text and digits, convert numbers to and from words, format Jalali time differences, or validate Iranian mobile numbers, cards, Sheba numbers, national IDs, bills and license plates.
---

# Farsi Kit

Use the installed ESM package. Check its version and public declarations when working with a different release. Import named values from `farsi-kit` or its public category subpaths, and import types with `import type`. No source checkout is required.

## Choose a conversion

- For input containing both Arabic-Indic and Persian digits, use `autoConvertDigitsToEN`. It keeps whitespace, punctuation and leading zeroes. For Latin digits only, `digitsEnToFa` converts them to Persian. For mixed output in Persian, use `digitsEnToFa(digitsArToFa(input))`. `digitsFaToEn` only converts Persian digits.
- For display text use `toPersianChars`. It preserves half-spaces and double-brace templates. For a search key use `normalizeText` on a copy. It removes joiners and diacritics, compresses repeated punctuation and spaces, and changes Latin digits to Persian.
- For display amounts use `addCommas`. An invalid format can return an empty string. Preserve decimal precision by using string input. For words use `numberToWords` on a safe integer or its ASCII representation. Check for empty input first, since an empty string becomes zero. The result can be a returned TypeError. Use `{ ordinal: true }` for ordinals.

## Forms

Keep phone and card inputs as strings. Separate input cleanup, identification and validation. Test with synthetic values and avoid logging personal data.

```ts
import { autoConvertDigitsToEN } from 'farsi-kit/digits';
import { isPhoneNumberValid } from 'farsi-kit/phone';
import { type NumberToWordsOptions, numberToWords } from 'farsi-kit/numbers';

const phone = autoConvertDigitsToEN('۰۹۱۲ ۰۰۰ ۰۰۰۰').replace(/[\s-]/g, '');
const supported = isPhoneNumberValid(phone);
const options: NumberToWordsOptions = { ordinal: true };
const result = numberToWords(3, options);
const label = typeof result === 'string' ? result : '';
```

Check for null or undefined before conversion. The six directional digit converters throw TypeError for either value. The automatic converter passes them through. An empty string is distinct from a missing value.

Use `getPhoneNumberPrefix` for syntax only. `phoneNumberDetail` returns a shared `OperatorModel` or null. The allocation record may differ from the current carrier. Call `phoneNumberNormalizer(phone, '+98')` after validation, or handle the exception it throws for invalid numbers. For example, `phoneNumberNormalizer('09', '+98')` throws an Error. Handle it in the application's catch block without matching the exception message. The application supplies any localized feedback.

For cards, import from `farsi-kit/banking`. Use `cardDigits` to normalize partial input. `resolveCardBank` tries an eight-digit prefix before a six-digit fallback and returns `CardBank | null`. Use `bankTitle(bank, 'fa')` after the null check. For a complete number use `verifyCardNumber(cardDigits(input)) === true`. The historical prefix allowlist differs from the display catalog, and neither a match nor a checksum verifies account ownership.

## Other Iranian data

- `wordsToNumber` returns `''` for empty input, a string with `addCommas` or non-Latin `digits`, and otherwise a number. For form input, use `input.trim().replace(/\s+/g, ' ')` to avoid `NaN` from extra spaces. Check `typeof value === 'number' && Number.isFinite(value)` before using number methods. Preserve zero.
- `moneyWordsToNumber` multiplies amounts below 1000 by 1000 unless `formal` is true, because یک تومن usually means 1000 tomans.
- `isShebaValid` accepts a Sheba number without its IR prefix, but `getShebaInfo` requires the upper-case prefix. Remove spaces and convert digits first.
- `verifyIranianNationalId` accepts 8 to 10 ASCII digits. `verifyIranianLegalId` returns undefined for empty input and ignores characters after the eleventh. Check `/^\d{11}$/` first in a form.
- `timeAgo` takes a Jalali `yyyy/mm/dd hh:mm:ss` string and throws for another format. Pass the comparison date as the second argument in tests.
- `getNumberPlateInfo` and `findCapitalByProvince` throw for unsupported input. `findProvinceFromCoordinate` throws outside Iran and adds a large table to the bundle.
- `autoArabicToPersian` converts text only if it contains an Arabic-only letter. Use `toPersianChars` for an unconditional conversion.

Verify the relevant examples with the installed package and the consumer's type checker. For a quick runtime check run

```sh
node --input-type=module -e "import {digitsEnToFa} from 'farsi-kit'; console.log(digitsEnToFa(12))"
```
