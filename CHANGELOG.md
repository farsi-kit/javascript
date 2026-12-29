# Changelog

## 0.9.0

- Parse Iranian car and motorcycle plates and look up their registration details with `farsi-kit/vehicle`.

## 0.8.0

- Look up provincial capitals and find the province containing a point with `farsi-kit/geography`.

## 0.7.0

- Standardize Jalali date strings and display relative times with `farsi-kit/time`.

## 0.6.0

- Check national ID format, check digits and issuing locations with `farsi-kit/identity`.

## 0.5.0

- Format card input, identify banks and check card, Sheba and bill data with `farsi-kit/banking`.

## 0.4.0

- Check Iranian mobile numbers and look up their original operator prefixes with `farsi-kit/phone`.

## 0.3.0

- Normalize letters, handle half-spaces, create slugs and analyze Persian text with `farsi-kit/text`.

## 0.2.0

- Added separators, Persian number words, ordinals and rial and toman parsing.

- Corrected the TypeScript return type of `wordsToNumber` for empty and possibly empty strings. With default options, check for `''` before using number methods on a form value. A known non-empty literal still infers `number`.
- Accepted a variable of type `WordsToNumberOptions` with a `string | number` result when the output format is unknown. Both typing changes preserve the JavaScript behavior.

### Differences from Persian Tools 5.0.0-beta.0

- Repeated calls to `isArabic` and `hasArabic` give consistent results.
- `wordsToNumber` recognizes spaced hundreds such as «چهار صد» and the magnitude «کوآدریلیون».
- The package uses `KitError`, `KitTypeError` and the `Kit:` diagnostic prefix.

## 0.1.1

- Added seven converters for Persian, Arabic-Indic and Latin digits.
