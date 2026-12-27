/** Number words from 0 to 90. */
export const UNITS = new Map<string, number>([
  ['صفر', 0],
  ['یک', 1],
  ['دو', 2],
  ['سه', 3],
  ['چهار', 4],
  ['پنج', 5],
  ['شش', 6],
  ['شیش', 6],
  ['هفت', 7],
  ['هشت', 8],
  ['نه', 9],
  ['ده', 10],
  ['یازده', 11],
  ['دوازده', 12],
  ['سیزده', 13],
  ['چهارده', 14],
  ['پانزده', 15],
  ['شانزده', 16],
  ['هفده', 17],
  ['هجده', 18],
  ['نوزده', 19],
  ['بیست', 20],
  ['سی', 30],
  ['چهل', 40],
  ['پنجاه', 50],
  ['شصت', 60],
  ['هفتاد', 70],
  ['هشتاد', 80],
  ['نود', 90],
]);

/** Multiples of one hundred. */
export const TEN = new Map<string, number>([
  ['صد', 100],
  ['یکصد', 100],
  ['یک‌صد', 100],
  ['دویست', 200],
  ['سیصد', 300],
  ['چهارصد', 400],
  ['پانصد', 500],
  ['ششصد', 600],
  ['هفتصد', 700],
  ['هشتصد', 800],
  ['نهصد', 900],
]);

/** Thousands and larger scales. */
export const MAGNITUDE = new Map<string, number>([
  ['هزار', 1000],
  ['میلیون', 1000000],
  ['بیلیون', 1000000000],
  ['میلیارد', 1000000000],
  ['تریلیون', 1000000000000],
  ['کوآدریلیون', 1000000000000000],
]);

/** Alternative spellings and their standard forms. */
export const TYPO_LIST = new Map<string, string>([
  ['شیش صد', 'ششصد'],
  ['یه', 'یک'],
  ['شش صد', 'ششصد'],
  ['هفت صد', 'هفتصد'],
  ['هشت صد', 'هشتصد'],
  ['نه صد', 'نهصد'],
  ['چارصد', 'چهارصد'],
  ['شیش‌صد', 'ششصد'],
  ['شش‌ضد', 'ششصد'],
  ['هفت‌صد', 'هفتصد'],
  ['هف ‌صد', 'هفتصد'],
  ['هشت‌صد', 'هشتصد'],
  ['نه‌صد', 'نهصد'],
  ['یک‌صد', 'یکصد'],
  ['هزارمين', 'هزارمین'],
  // numberToWords writes some hundreds with a space, so every such form must be readable.
  ['یک صد', 'یکصد'],
  ['سه صد', 'سیصد'],
  ['چهار صد', 'چهارصد'],
  ['چار صد', 'چهارصد'],
  ['پنج صد', 'پانصد'],
  ['سی‌صد', 'سیصد'],
  ['سه‌صد', 'سیصد'],
  ['چهار‌صد', 'چهارصد'],
  ['پان‌صد', 'پانصد'],
  ['پنج‌صد', 'پانصد'],
  ['شش‌صد', 'ششصد'],
]);

/** Matches every key in the spelling table. */
export const TYPO_PATTERN = new RegExp(Array.from(TYPO_LIST.keys()).join('|'), 'gi');

/** Words in UNITS. */
export const UNIT_KEYS = Array.from(UNITS.keys());

/** Words in TEN. */
export const TEN_KEYS = Array.from(TEN.keys());

/** Words in MAGNITUDE. */
export const MAGNITUDE_KEYS = Array.from(MAGNITUDE.keys());

/** All number words. */
export const NUMBER_WORDS = [...UNIT_KEYS, ...TEN_KEYS, ...MAGNITUDE_KEYS];

/** Conjunction between number words, without and with spaces. */
export const JOINERS = ['و', ' و '];

/** Negative and positive signs in words. */
export const PREFIXES = ['منفی', 'مثبت'];

/** Default vocabulary for spelling correction. */
export const ALL_WORDS = [...NUMBER_WORDS, ...JOINERS, ...PREFIXES];
