/** Spellings of toman and rial. */
export const CURRENCY_UNITS = new Map<string, 'toman' | 'rial'>([
  ['تومن', 'toman'],
  ['تومان', 'toman'],
  ['تمن', 'toman'],
  ['تمان', 'toman'],
  ['توم', 'toman'],
  ['تومون', 'toman'],
  ['تمون', 'toman'],

  ['ریال', 'rial'],
  ['ریل', 'rial'],
  ['ریول', 'rial'],
]);

/** One toman is ten rials. */
export const CURRENCY_MULTIPLIERS = {
  TOMAN_TO_RIAL: 10,
  RIAL_TO_TOMAN: 0.1,
} as const;

/** Multiplier for spoken amounts that omit the word هزار. */
export const COLLOQUIAL_MULTIPLIERS = {
  REGULAR: 1000,
  FORMAL: 1,
} as const;

/** All currency spellings. */
const CURRENCY_KEYS = Array.from(CURRENCY_UNITS.keys());

/** Escape characters with a special meaning in regular expressions. */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Matches every currency spelling. Word boundaries do not work with Persian letters. */
export const CURRENCY_PATTERN = new RegExp(`(${CURRENCY_KEYS.map(escapeRegex).join('|')})`, 'g');
